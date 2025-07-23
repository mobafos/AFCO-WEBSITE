
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send, Loader2 } from 'lucide-react';
import { servicesData } from '@/lib/servicesData';
import { cn } from '@/lib/utils';
import React from 'react';

// This is the correct implementation based on the user's request.
// It keeps the form's structure and styling while using Web3Forms.
export function ContactForm({ textareaClassName }: { textareaClassName?: string }) {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  
  // This function will be called when the form is submitted.
  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevent default form submission
    setIsSubmitting(true);
    
    // We can show a success message or handle errors here in the future
    // For now, it will just submit to Web3Forms and they will handle the thank you page.

    event.currentTarget.submit(); // Manually submit the form
  };

  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      className="space-y-4 text-left"
    >
      <input type="hidden" name="access_key" value="b69254f4-b671-4558-8e37-fda21668f5e5" />
      
      <Input
        placeholder="Full Name"
        name="name" // Added name attribute
        className="bg-white/10 border-white/20 placeholder:text-gray-400"
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          placeholder="Email Address"
          type="email"
          name="email" // Added name attribute
          className="bg-white/10 border-white/20 placeholder:text-gray-400"
          required
        />
        <Input
          type="tel"
          placeholder="Phone Number"
          name="phone" // Added name attribute
          className="bg-white/10 border-white/20 placeholder:text-gray-400"
          required
        />
      </div>

      <Textarea
        placeholder="Your Message"
        name="message" // Added name attribute
        className={cn(
          "resize-none bg-white/10 border-white/20 placeholder:text-gray-400 min-h-[160px]",
          textareaClassName
        )}
        required
      />
      
       <select
          name="service" // Added name attribute
          required
          className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-white/10 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-gray-400"
       >
          <option value="" disabled selected>Select a service</option>
          {servicesData.map((service) => (
            <option key={service.id} value={service.title} className="text-black">
              {service.title}
            </option>
          ))}
          <option value="Other" className="text-black">Other</option>
       </select>

      <Button
        type="submit"
        className="w-full bg-primary text-primary-foreground font-bold hover:bg-primary/90"
      >
          <>
            Send Message
            <Send className="ml-2 h-4 w-4" />
          </>
      </Button>
    </form>
  );
}
