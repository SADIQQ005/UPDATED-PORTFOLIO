import { useState, type ReactNode } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
} from "./ui/dialog";

interface FormData {
  email: string;
  message: string;
}

function ContactFormDialog({ trigger }: { trigger: ReactNode }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();
  const [open, setOpen] = useState(false);

  const onSubmit: SubmitHandler<FormData> = (data) => {
    const subject = encodeURIComponent("Portfolio inquiry from " + data.email);
    const body = encodeURIComponent(data.message);
    window.location.href = `mailto:abusadiqq005@gmail.com?subject=${subject}&body=${body}`;
    setOpen(false);
    reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg">Get in touch</DialogTitle>
          <DialogDescription>
            Send a note and I'll get back to you as soon as possible.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="contact-email"
              className="text-sm font-medium text-foreground"
            >
              Your email
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="you@company.com"
              {...register("email", { required: "Email is required" })}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-foreground focus:ring-2 focus:ring-ring/30"
            />
            {errors.email && (
              <span className="text-sm text-red-500">{errors.email.message}</span>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-message"
              className="text-sm font-medium text-foreground"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              placeholder="Tell me about the project or role…"
              rows={5}
              {...register("message", { required: "Message is required" })}
              className="w-full min-h-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-foreground focus:ring-2 focus:ring-ring/30"
            ></textarea>
            {errors.message && (
              <span className="text-sm text-red-500">{errors.message.message}</span>
            )}
          </div>

          <DialogFooter className="sm:justify-start">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
            >
              Send message
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ContactFormDialog;