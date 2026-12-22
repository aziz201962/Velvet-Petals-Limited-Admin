"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Modal } from "@/components/modals/modal";
import { useStoreModal } from "@/app/hooks/use-store-modal";
import {  Form,  FormControl,  FormField,  FormItem,  FormLabel, FormMessage,} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";


const formSchema = z.object({
  name: z.string().min(2).max(100),
});

export const StoreModal = () => {
  const storeModal = useStoreModal();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log(values);
  };

  return (
    <Modal
      title="Create New Store"
      description="Add a new store to manage products and categories"
      isOpen={storeModal.isOpen}
      onClose={storeModal.closeModal}
    >
     <div>
      <div className="space-y-4 py-2 pb-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8"/>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-purple-600 font-(family-name:--font-geist-mono)">
                      Store Name
                    </FormLabel>
                <FormControl>
                  <Input
                      placeholder="🌸 Velvet Petals Flowers Limited 🌹"
                        className="placeholder:text-purple-400 border-purple-200 focus-visible:ring-purple-400"
                      {...field}
/>
                </FormControl>
                <FormMessage/>
              </FormItem>
            )}
          />
          <div className="pt-6 space-x-2 flex items-center justify-end w-full">
            < Button 
            variant="outline"
            onClick={storeModal.closeModal}
            >
              Cancel</Button>
              < Button type="submit">Continue</Button>
          </div>
          
        </Form>
      </div>
     </div>
    </Modal>
  );
};