import { useListingsStore } from "@/stores/listingsStore";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const MyListings = () => {
  const listings = useListingsStore((s) => s.listings);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const data = sessionStorage.getItem('currentUser');
    if (data) setUser(JSON.parse(data));
  }, []);

  const myListings = useMemo(() => {
    if (!user) return [];
    return listings.filter(l => l.seller === user.fullName);
  }, [listings, user]);

  return (
    <div className="min-h-screen container mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold mb-4">My Listings</h1>
      {myListings.length === 0 ? (
        <div className="p-6 bg-card rounded-xl text-center">You have no listings yet.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myListings.map(l => (
            <div key={l.id} className="bg-card p-4 rounded-xl border border-border">
              <div className="aspect-video bg-muted flex items-center justify-center text-4xl overflow-hidden">
                {typeof l.image === 'string' && l.image.startsWith('data:image') ? (
                  <img src={l.image} alt={l.title} className="w-full h-full object-cover" />
                ) : (
                  <span>{l.image}</span>
                )}
              </div>
              <h3 className="font-semibold mt-3">{l.title}</h3>
              <p className="text-muted-foreground">₹{l.price}</p>
              <p className="text-xs mt-2">Status: {l.status && l.status === 'sold' ? 'Sold' : 'Active'}</p>
              <div className="mt-3 flex gap-2">
                <Link to={`/product/${l.id}`}><Button>View</Button></Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyListings;
