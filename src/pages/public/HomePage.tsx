/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Users, Briefcase, ClipboardList, CreditCard, ArrowRight } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { Card, CardContent } from "../../components/ui/Card";
import { motion } from "framer-motion";
import { useAuthStore } from "../../store/authStore";

export function HomePage() {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const features = [
    {
      icon: Users,
      title: "Family Registration",
      description: "Register your family to access social protection services and benefits tailored to your needs."
    },
    {
      icon: Briefcase,
      title: "Programme Management",
      description: "Discover and enroll in government welfare programmes designed to support your livelihood."
    },
    {
      icon: ClipboardList,
      title: "Case Tracking",
      description: "Monitor the status of your applications and grievances in real-time with transparent tracking."
    },
    {
      icon: CreditCard,
      title: "Livelihood Disbursements",
      description: "Receive financial support and benefits directly through secure and efficient disbursement channels."
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary py-24 text-white lg:py-32">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="mx-auto max-w-7xl px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur-md">
                <Shield className="h-4 w-4 text-accent" />
                <span>Modernizing Social Protection</span>
              </div>
              <h1 className="mb-6 text-5xl font-extrabold tracking-tight lg:text-7xl">
                Social Protection for <span className="text-accent">Every Family</span>
              </h1>
              <p className="mb-8 text-xl text-primary-light/80 max-w-xl leading-relaxed">
                Access government social welfare programmes, register your family, and receive the benefits you deserve through our unified national platform.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-amber-600 text-white border-none shadow-lg shadow-accent/20">
                  <Link to="/register">
                    Register a Family
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  <Link to="/login">Citizen Login</Link>
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-accent/20 blur-3xl" />
                <img
                  src="https://picsum.photos/seed/shield-hero/800/600"
                  alt="SHIELD Platform"
                  className="relative rounded-3xl shadow-2xl border border-white/10"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-text lg:text-4xl">About the Platform</h2>
            <p className="mx-auto max-w-2xl text-text-muted">
              The Social Protection Information System (SPIS) is designed to streamline access to government welfare programmes and ensure benefits reach those who need them most.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-none bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <feature.icon className="h-7 w-7" />
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-text">{feature.title}</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-text lg:text-4xl">How it Works</h2>
          </div>
          
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 hidden lg:block -translate-y-1/2" />
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
              {[
                { step: "01", title: "Register", desc: "Create an account and provide your family details through our secure portal." },
                { step: "02", title: "Get Evaluated", desc: "Our automated engine evaluates your eligibility for various social programmes." },
                { step: "03", title: "Receive Benefits", desc: "Approved beneficiaries receive support directly through their preferred channels." }
              ].map((item, index) => (
                <div key={index} className="relative flex flex-col items-center text-center">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white text-xl font-bold shadow-lg shadow-primary/20 relative z-10">
                    {item.step}
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-text">{item.title}</h3>
                  <p className="text-sm text-text-muted max-w-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
