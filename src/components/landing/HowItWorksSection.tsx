import { motion } from "framer-motion";
import { 
  GraduationCap, 
  Camera, 
  ShoppingBag, 
  MessageSquare, 
  Shield, 
  PartyPopper,
  ArrowRight
} from "lucide-react";

const steps = [
  {
    step: 1,
    icon: GraduationCap,
    title: "Verify Your College Email",
    description: "Sign up with your official college email (.edu or institute domain) to get started.",
    highlight: "Takes 30 seconds",
  },
  {
    step: 2,
    icon: Camera,
    title: "Upload College ID",
    description: "Upload your student ID for AI-powered verification. Instant approval for valid IDs.",
    highlight: "AI Verified",
  },
  {
    step: 3,
    icon: ShoppingBag,
    title: "List or Browse Items",
    description: "Post what you're selling or browse campus-exclusive listings from verified students.",
    highlight: "Campus Only",
  },
  {
    step: 4,
    icon: MessageSquare,
    title: "Chat & Negotiate",
    description: "Use encrypted chat with AI Negotiator to find the perfect price for both parties.",
    highlight: "AI Assisted",
  },
  {
    step: 5,
    icon: Shield,
    title: "Secure Escrow Payment",
    description: "Pay through our secure escrow. Money is held safely until you confirm delivery.",
    highlight: "100% Protected",
  },
  {
    step: 6,
    icon: PartyPopper,
    title: "Complete & Review",
    description: "Confirm delivery, payment releases to seller, and leave ratings to build trust.",
    highlight: "Build Reputation",
  },
];

export const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            How <span className="text-gradient">CampusX</span> Works
          </h2>
          <p className="text-lg text-muted-foreground">
            From signup to successful trade in 6 simple steps. 
            No complexity, just safety and convenience.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-success -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-card rounded-2xl border border-border p-6 hover:border-secondary/30 transition-colors duration-300 h-full">
                  {/* Step Number */}
                  <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground text-sm font-bold">
                    Step {step.step}
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 mt-2">
                    <step.icon className="w-7 h-7 text-secondary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{step.description}</p>

                  {/* Highlight Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-success/10 text-success text-xs font-medium">
                    <Shield className="w-3 h-3" />
                    {step.highlight}
                  </div>
                </div>

                {/* Arrow (visible on larger screens between items) */}
                {index < steps.length - 1 && index % 3 !== 2 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                    <div className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-secondary" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
