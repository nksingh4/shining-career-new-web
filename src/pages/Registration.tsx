import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ShieldCheck } from "lucide-react";

export default function Registration() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Registration Successful!",
        description: "Your details have been submitted. An expert counsellor will call you shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <MainLayout>
      <section className="bg-primary pt-20 pb-32 px-4 relative">
        <div className="container mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Student Registration</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Take the first step towards a bright future. Register for free counselling and admission assistance.
          </p>
        </div>
      </section>

      <section className="pb-24 px-4 -mt-20 relative z-20">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 md:p-12">
            <div className="flex items-center justify-center gap-2 mb-8 text-green-600 bg-green-50 w-fit mx-auto px-4 py-2 rounded-full text-sm font-semibold">
              <ShieldCheck className="w-4 h-4" />
              Your data is 100% secure and confidential
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Personal Details */}
              <div>
                <h3 className="text-xl font-bold font-serif text-primary border-b border-gray-100 pb-3 mb-6">Personal Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Full Name *</label>
                    <Input required placeholder="Enter student's name" className="bg-gray-50 h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Mobile Number *</label>
                    <Input required type="tel" placeholder="+91 XXXXX XXXXX" className="bg-gray-50 h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Email Address *</label>
                    <Input required type="email" placeholder="example@email.com" className="bg-gray-50 h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">City & State *</label>
                    <Input required placeholder="e.g. Patna, Bihar" className="bg-gray-50 h-12" />
                  </div>
                </div>
              </div>

              {/* Academic Details */}
              <div>
                <h3 className="text-xl font-bold font-serif text-primary border-b border-gray-100 pb-3 mb-6">Academic Requirements</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Highest Qualification *</label>
                    <Select required>
                      <SelectTrigger className="bg-gray-50 h-12">
                        <SelectValue placeholder="Select qualification" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10th">10th Pass</SelectItem>
                        <SelectItem value="12th">12th Pass / Appearing</SelectItem>
                        <SelectItem value="graduate">Graduate</SelectItem>
                        <SelectItem value="diploma">Diploma Holder</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Course Interested In *</label>
                    <Select required>
                      <SelectTrigger className="bg-gray-50 h-12">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="engineering">Engineering (B.Tech / M.Tech)</SelectItem>
                        <SelectItem value="medical">Medical (MBBS / BDS)</SelectItem>
                        <SelectItem value="nursing">Nursing & Pharmacy</SelectItem>
                        <SelectItem value="management">Management (MBA / BBA)</SelectItem>
                        <SelectItem value="it">Computer & IT (BCA / MCA)</SelectItem>
                        <SelectItem value="other">Other Programs</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-semibold text-gray-700">Preferred College / Location (Optional)</label>
                    <Input placeholder="e.g. Prefer colleges in Delhi NCR" className="bg-gray-50 h-12" />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-semibold text-gray-700">Any Specific Queries? (Optional)</label>
                    <Textarea placeholder="Ask about fees, scholarships, placement etc." className="bg-gray-50 min-h-[100px] resize-none" />
                  </div>
                </div>
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full h-14 text-lg font-bold bg-accent text-primary hover:bg-accent/90 shadow-lg rounded-xl">
                {isSubmitting ? "Submitting..." : "Register Now"}
              </Button>
              
              <p className="text-center text-sm text-gray-500 mt-4">
                By registering, you agree to our Terms & Conditions and Privacy Policy.
              </p>
            </form>

          </div>
        </div>
      </section>

    </MainLayout>
  );
}