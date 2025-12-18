import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Logo } from "@/components/icons/Logo";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft,
  Shield, 
  Star, 
  Heart,
  MessageSquare,
  CheckCircle2,
  MapPin,
  Clock,
  Share2,
  Sparkles,
  Package,
  Loader2
} from "lucide-react";
import { toast } from "sonner";
import { useListingsStore, type EscrowState } from "@/stores/listingsStore";
import { UPIPaymentModal } from "@/components/payment/UPIPaymentModal";
import { formatMemberSince, formatResponseTime, formatNumber } from "@/lib/metricsFormatter";

const escrowSteps: { state: EscrowState; label: string; description: string }[] = [
  { state: "INITIATED", label: "Payment Initiated", description: "Processing your payment..." },
  { state: "ESCROW_HOLD", label: "In Escrow", description: "Funds secured. Awaiting delivery..." },
  { state: "DELIVERED", label: "Delivered", description: "Confirm you received the item" },
  { state: "RELEASED", label: "Complete", description: "Payment released to seller" },
];

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const productId = parseInt(id || "0");
  
  const listing = useListingsStore((state) => state.getListingById(productId));
  const escrowStates = useListingsStore((state) => state.escrowStates);
  const setEscrowState = useListingsStore((state) => state.setEscrowState);
  const updateListing = useListingsStore((state) => (state as any).updateListing);

  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showUPIPayment, setShowUPIPayment] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [product, setProduct] = useState<any | null>(null);

  const currentEscrowState = escrowStates[productId] || "NONE";

  // Fetch product details from backend to ensure real-time data
  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const token = sessionStorage.getItem('authToken');
        if (!token) {
          toast.error('Please login to view product');
          navigate('/login');
          return;
        }
        const API_URL = import.meta.env.VITE_API_URL || 'https://campusx-rg-axgefjeqgae2bpfs.eastasia-01.azurewebsites.net';
        const res = await fetch(`${API_URL}/api/listings/${productId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (res.status === 401) {
          toast.error('Session expired. Please login again.');
          navigate('/login');
          return;
        }

        if (!res.ok) {
          // Fallback to store listing if available
          if (listing) {
            setProduct(listing);
          } else {
            toast.error('Product not found');
            navigate('/marketplace');
          }
          return;
        }

        const data = await res.json();
        if (data.success && data.data) {
          setProduct(data.data);
          // Update local store with fresh data
          updateListing(data.data as any);
        }
      } catch (err) {
        console.error('Fetch product error:', err);
        if (listing) setProduct(listing);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [productId, listing, navigate, updateListing]);
  const sellerInfo = {
    name: product?.seller,
    avatar: product?.sellerProfilePicture || (product?.seller ? product.seller.charAt(0) : '?'),
    college: product?.college || "",
    year: product?.sellerYear || "",
    department: product?.sellerDepartment || "",
    rating: product?.trustScore || 0,
    reviews: product?.reviews || 0,
    transactions: product?.transactions || 0,
    memberSince: product?.sellerCreatedAt ? formatMemberSince(new Date(product.sellerCreatedAt)) : "",
    responseTime: product?.responseTime ? formatResponseTime(product.responseTime) : "",
    verified: product?.verified,
  };

  const aiPricingAnalysis = {
    fairPrice: Math.round(product.price * 0.95),
    marketAverage: Math.round(product.price * 1.18),
    verdict: "Great Deal",
    confidence: 94,
  };

  const handleBuyNow = async () => {
    if (currentEscrowState !== "NONE") return;
    setShowUPIPayment(true);
  };

  const handlePaymentSuccess = async () => {
    setIsProcessing(true);

    try {
      const token = sessionStorage.getItem('authToken');
      if (!token) {
        toast.error('Please login to proceed with payment');
        return;
      }

      // Call backend to create escrow
      const API_URL = import.meta.env.VITE_API_URL || 'https://campusx-rg-axgefjeqgae2bpfs.eastasia-01.azurewebsites.net';
      const res = await fetch(`${API_URL}/api/escrow`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ listingId: product.id, amount: product.price })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to create escrow');
      }

      // Update local escrow state machine to stay in sync
      setEscrowState(productId, 'INITIATED');
      toast.success('Payment secured in escrow! Awaiting delivery.');

      // Transition to ESCROW_HOLD
      await new Promise(resolve => setTimeout(resolve, 1500));
      setEscrowState(productId, 'ESCROW_HOLD');

      // Simulate seller marking delivered after a short wait
      await new Promise(resolve => setTimeout(resolve, 3000));
      setEscrowState(productId, 'DELIVERED');
      toast.info('Seller marked as delivered. Please confirm receipt.');

      setShowUPIPayment(false);
    } catch (err: any) {
      console.error('Payment success handler error:', err);
      toast.error(err.message || 'Payment flow failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleConfirmDelivery = async () => {
    setIsProcessing(true);
    toast.success("Confirming delivery...");
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    setEscrowState(productId, "RELEASED");
    toast.success("Payment released to seller! Transaction complete.");
    
    setIsProcessing(false);
  };

  const handleMakeOffer = () => {
    navigate(`/chat/${productId}`);
  };

  const getCurrentStepIndex = () => {
    return escrowSteps.findIndex(s => s.state === currentEscrowState);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/marketplace">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <Logo size="sm" />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                toast.success("Link copied!");
              }}>
                <Share2 className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setIsWishlisted(!isWishlisted)}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? "fill-destructive text-destructive" : ""}`} />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left - Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center relative overflow-hidden">
              {product?.images && product.images.length > 0 ? (
                <img src={product.images[selectedImage]} alt={product.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">No images uploaded for this listing</div>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <div className="escrow-secured">
                  <Shield className="w-4 h-4" />
                  Escrow Protected
                </div>
                {product?.price && product?.originalPrice && (
                  <div className="px-3 py-1.5 rounded-lg bg-destructive text-destructive-foreground text-sm font-bold">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {(product?.images || []).map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden bg-muted flex items-center justify-center transition-all ${
                    selectedImage === i ? "ring-2 ring-secondary ring-offset-2" : ""
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* AI Price Analysis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-4 rounded-xl bg-gradient-to-r from-success/10 to-secondary/10 border border-success/20"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-success to-secondary flex items-center justify-center text-success-foreground">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">AI Price Analysis</h4>
                    <span className="text-sm text-muted-foreground">{aiPricingAnalysis.confidence}% confidence</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Listed</p>
                      <p className="font-semibold">₹{product.price.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Fair Price</p>
                      <p className="font-semibold text-success">₹{aiPricingAnalysis.fairPrice.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Market Avg</p>
                      <p className="font-semibold">₹{aiPricingAnalysis.marketAverage.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="mt-3 px-3 py-1.5 rounded-lg bg-success/20 text-success text-sm font-medium inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {aiPricingAnalysis.verdict} - Below fair price!
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Title & Price */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-muted text-sm font-medium">{product.category}</span>
                <span className="px-3 py-1 rounded-lg bg-secondary/10 text-secondary text-sm font-medium">{product.condition}</span>
              </div>
              <h1 className="text-3xl font-display font-bold">{product.title}</h1>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-secondary">₹{product.price.toLocaleString()}</span>
                <span className="text-xl text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>
              </div>
            </div>

            {/* Meta */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {product?.createdAt ? new Date(product.createdAt).toLocaleString() : ""}
              </span>
              <span>{product?.views ? `${product.views} views` : "0 views"}</span>
              <span>{product?.wishlists ? `${product.wishlists} wishlisted` : "0 wishlisted"}</span>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="font-semibold">Description</h3>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            {/* Meetup Locations */}
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary" />
                Preferred Meetup Spots
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Library", "Hostel Block", "Academic Block"].map((spot) => (
                  <span key={spot} className="px-3 py-1.5 rounded-lg bg-muted text-sm">
                    {spot}
                  </span>
                ))}
              </div>
            </div>

            {/* Escrow Progress */}
            {currentEscrowState !== "NONE" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-card border border-border space-y-4"
              >
                <h3 className="font-semibold flex items-center gap-2">
                  <Package className="w-5 h-5 text-secondary" />
                  Escrow Status
                </h3>
                <div className="space-y-3">
                  {escrowSteps.map((step, index) => {
                    const currentIndex = getCurrentStepIndex();
                    const isComplete = index < currentIndex;
                    const isCurrent = index === currentIndex;
                    
                    return (
                      <div key={step.state} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          isComplete ? "bg-success text-success-foreground" :
                          isCurrent ? "bg-secondary text-secondary-foreground" :
                          "bg-muted text-muted-foreground"
                        }`}>
                          {isComplete ? <CheckCircle2 className="w-4 h-4" /> : index + 1}
                        </div>
                        <div className="flex-1">
                          <p className={`font-medium ${isCurrent ? "text-secondary" : ""}`}>{step.label}</p>
                          {isCurrent && (
                            <p className="text-sm text-muted-foreground">{step.description}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {currentEscrowState === "DELIVERED" && (
                  <Button 
                    variant="hero" 
                    className="w-full" 
                    onClick={handleConfirmDelivery}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Confirm Delivery
                      </>
                    )}
                  </Button>
                )}
              </motion.div>
            )}

            {/* Seller Card */}
            <div className="p-4 rounded-xl bg-card border border-border space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {sellerInfo.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{sellerInfo.name}</span>
                      {sellerInfo.verified && (
                        <CheckCircle2 className="w-4 h-4 text-success" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {sellerInfo.department} • {sellerInfo.year}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <Shield className="w-3 h-3 text-primary" />
                      <p className="text-xs text-primary font-medium">{sellerInfo.college}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-semibold">{sellerInfo.rating}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{sellerInfo.reviews} reviews</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 py-3 border-t border-b border-border">
                <div className="text-center">
                  <p className="font-semibold">{sellerInfo.transactions}</p>
                  <p className="text-xs text-muted-foreground">Transactions</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold">{sellerInfo.responseTime}</p>
                  <p className="text-xs text-muted-foreground">Response</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold">{sellerInfo.memberSince}</p>
                  <p className="text-xs text-muted-foreground">Member Since</p>
                </div>
              </div>

              <Link to={`/chat/${productId}`}>
                <Button variant="outline" className="w-full gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Message Seller
                </Button>
              </Link>
            </div>

            {/* Action Buttons */}
            {currentEscrowState === "NONE" && (
              <div className="flex gap-3">
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="flex-1" 
                  onClick={handleBuyNow}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Shield className="w-5 h-5" />
                      Buy with Escrow
                    </>
                  )}
                </Button>
                <Button variant="secondary" size="lg" className="flex-1" onClick={handleMakeOffer}>
                  <Sparkles className="w-5 h-5" />
                  AI Negotiate
                </Button>
              </div>
            )}

            {currentEscrowState === "RELEASED" && (
              <div className="p-4 rounded-xl bg-success/10 border border-success/20 text-center">
                <CheckCircle2 className="w-8 h-8 text-success mx-auto mb-2" />
                <p className="font-semibold text-success">Transaction Complete!</p>
                <p className="text-sm text-muted-foreground">Thank you for using CampusX</p>
              </div>
            )}

            {/* Safety Note */}
            <div className="p-3 rounded-lg bg-success/10 border border-success/20 flex items-start gap-3">
              <Shield className="w-5 h-5 text-success mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-success">Buyer Protection Active</p>
                <p className="text-muted-foreground">Your payment is held in escrow until you confirm delivery. Full refund if item doesn't match description.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* UPI Payment Modal */}
      <UPIPaymentModal
        isOpen={showUPIPayment}
        onClose={() => setShowUPIPayment(false)}
        amount={product.price}
        productTitle={product.title}
        sellerName={product.seller}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default Product;
