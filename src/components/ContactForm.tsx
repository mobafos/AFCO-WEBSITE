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

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({ message: 'A valid email is required.' }),
  phone: z.string().min(1, { message: 'Phone number is required.' }),
  service: z.string({
    required_error: 'Please select a service.',
  }),
  message: z
    .string()
    .min(10, {
      message: 'Message must be at least 10 characters.',
    })
    .max(500, {
      message: 'Message must not be longer than 500 characters.',
    }),
});

export function ContactForm({ textareaClassName }: { textareaClassName?: string }) {
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // This function is no longer needed as we are using a direct form post.
  // The logic is kept here for context but is not used.
  // async function onSubmit(data: z.infer<typeof formSchema>) { ... }

  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      className="space-y-4 text-left"
      onSubmit={() => setIsSubmitting(true)}
    >
      <input type="hidden" name="access_key" value="b69254f4-b671-4558-8e37-fda21668f5e5" />

      {/* The form inputs are kept as-is, but are now standard inputs instead of FormFields */}
      <Input
        placeholder="Full Name"
        name="name"
        className="bg-white/10 border-white/20 placeholder:text-gray-400"
        disabled={isSubmitting}
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          placeholder="Email Address"
          name="email"
          type="email"
          className="bg-white/10 border-white/20 placeholder:text-gray-400"
          disabled={isSubmitting}
          required
        />
        <Input
          type="tel"
          placeholder="Phone Number"
          name="phone"
          className="bg-white/10 border-white/20 placeholder:text-gray-400"
          disabled={isSubmitting}
          required
        />
      </div>

      <Select name="service" required disabled={isSubmitting}>
        <SelectTrigger className="bg-white/10 border-white/20 text-gray-400">
          <SelectValue placeholder="Select a service" />
        </SelectTrigger>
        <SelectContent>
          {servicesData.map((service) => (
            <SelectItem key={service.id} value={service.title}>
              {service.title}
            </SelectItem>
          ))}
          <SelectItem value="Other">Other</SelectItem>
        </SelectContent>
      </Select>

      <Textarea
        placeholder="Your Message"
        name="message"
        className={cn(
          "resize-none bg-white/10 border-white/20 placeholder:text-gray-400 min-h-[160px]",
          textareaClassName
        )}
        disabled={isSubmitting}
        required
      />

      <Button
        type="submit"
        className="w-full bg-primary text-primary-foreground font-bold hover:bg-primary/90"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
