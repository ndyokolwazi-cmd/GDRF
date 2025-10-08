import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Contact() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We will get back to you soon.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
    },
    onError: (error) => {
      toast({
        title: "Error sending message",
        description: "Please try again later.",
        variant: "destructive",
      });
      console.error("Contact form error:", error);
    },
  });

  const onSubmit = (data: InsertContactMessage) => {
    mutation.mutate(data);
  };

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Get In Touch</h1>
          <p className="text-xl text-neutral-900 max-w-3xl mx-auto">
            Ready to make a difference? Contact us to learn more about our work or explore partnership opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-neutral-50 rounded-xl p-8">
            <h2 className="text-2xl font-inter font-semibold text-neutral-900 mb-6">Send us a message</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a subject" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                          <SelectItem value="Golf Day 2025 - February 13th">Golf Day 2025 - February 13th</SelectItem>
                          <SelectItem value="CSI Partnership">CSI Partnership</SelectItem>
                          <SelectItem value="Corporate Partnership">Corporate Partnership</SelectItem>
                          <SelectItem value="Computer Centre Support">Computer Centre Support</SelectItem>
                          <SelectItem value="Volunteer Interest">Volunteer Interest</SelectItem>
                          <SelectItem value="Donation Information">Donation Information</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={4} className="resize-none" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-blue-700"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-inter font-semibold text-neutral-900 mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4 flex-shrink-0">
                    <i className="fas fa-map-marker-alt text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">Address</h4>
                    <p className="text-neutral-900">23 Morling Street, Howick</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4 flex-shrink-0">
                    <i className="fas fa-phone text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">Phone</h4>
                    <p className="text-neutral-900">033 004 0058</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4 flex-shrink-0">
                    <i className="fas fa-envelope text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">Email</h4>
                    <p className="text-neutral-900">office@gdrf.co.za</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h2 className="text-2xl font-inter font-semibold text-neutral-900 mb-6">Follow Us</h2>
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com/GDRF_KZN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-pink-500 hover:bg-pink-600 text-white p-4 rounded-lg transition-colors flex items-center justify-center w-16 h-16"
                >
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a
                  href="https://facebook.com/GlobalDisasterReliefFoundationNPC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg transition-colors flex items-center justify-center w-16 h-16"
                >
                  <i className="fab fa-facebook-f text-xl"></i>
                </a>
              </div>
              <p className="text-sm text-neutral-900 mt-4">
                <i className="fab fa-instagram text-pink-500 mr-2"></i>@GDRF_KZN<br />
                <i className="fab fa-facebook text-blue-600 mr-2"></i>Global Disaster Relief Foundation NPC
              </p>
            </div>

            {/* Donation Information */}
            <div className="bg-green-50 p-6 rounded-xl mb-8">
              <h3 className="text-xl font-inter font-semibold text-neutral-900 mb-4">Support Our Work</h3>
              <div className="grid md:grid-cols-2 gap-4 items-center">
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-2">Banking Details</h4>
                  <p className="text-sm text-neutral-700 mb-1"><strong>Bank:</strong> FNB</p>
                  <p className="text-sm text-neutral-700 mb-1"><strong>Account:</strong> 63109116459</p>
                  <p className="text-xs text-neutral-600 mt-2">Please reference your payment for tracking</p>
                </div>
                <div className="text-center">
                  <img
                    src="/attached_assets/SnapCode_peav-9Cg_1755685708178.png"
                    alt="SnapScan QR Code for GDRF Donations"
                    className="w-32 h-auto rounded-lg shadow-sm mx-auto mb-2"
                  />
                  <p className="text-xs text-neutral-600">Scan to donate via SnapScan</p>
                </div>
              </div>
            </div>

            {/* CSI Partnership Information */}
            <div className="bg-blue-50 p-6 rounded-xl mb-8">
              <h3 className="text-xl font-inter font-semibold text-neutral-900 mb-4">CSI Partnership Opportunities</h3>
              <div className="space-y-3 text-sm text-neutral-900">
                <div className="flex items-start">
                  <i className="fas fa-check-circle text-secondary mr-3 mt-1"></i>
                  <div>
                    <strong>Section 18A Tax Benefits:</strong> All donations qualify for tax deductions under South African tax law
                  </div>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-check-circle text-secondary mr-3 mt-1"></i>
                  <div>
                    <strong>Computer Centre Sponsorship:</strong> Support digital literacy programs and equipment needs
                  </div>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-check-circle text-secondary mr-3 mt-1"></i>
                  <div>
                    <strong>Skills-Based Volunteering:</strong> Contribute professional expertise to our programs
                  </div>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-check-circle text-secondary mr-3 mt-1"></i>
                  <div>
                    <strong>Strategic Partnerships:</strong> Long-term collaborations aligned with corporate sustainability goals
                  </div>
                </div>
              </div>
            </div>

            {/* Impact Stats */}
            <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 rounded-xl">
              <h3 className="text-xl font-inter font-semibold mb-4">Our Impact</h3>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">1,200+</div>
                  <div className="text-sm opacity-90">Lives Touched</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">25</div>
                  <div className="text-sm opacity-90">Communities Served</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">150+</div>
                  <div className="text-sm opacity-90">Students Supported</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">50+</div>
                  <div className="text-sm opacity-90">Emergency Responses</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
