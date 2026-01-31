"use client";

import * as React from "react";
import { useFormStatus } from "react-dom";
import { Sparkles, Copy, Loader2, Wand2 } from "lucide-react";

import { handleCommandSuggestion } from "@/app/actions";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Thinking...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Suggest Command
        </>
      )}
    </Button>
  );
}

export function AiCommandSuggester() {
  const [state, formAction] = React.useActionState(handleCommandSuggestion, {
    data: null,
    error: null,
  });
  const { toast } = useToast();
  const formRef = React.useRef<HTMLFormElement>(null);

  React.useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      });
    }
  }, [state, toast]);

  const handleCopyToClipboard = () => {
    if (state.data) {
      navigator.clipboard.writeText(state.data);
      toast({
        title: "Command Copied!",
        description: "The suggested command has been copied to your clipboard.",
      });
    }
  };

  return (
    <Accordion type="single" collapsible className="w-full mb-8">
      <AccordionItem value="item-1">
        <AccordionTrigger className="text-xl font-headline bg-primary/10 hover:bg-primary/20 px-4 rounded-lg border border-primary/20 text-primary">
            <div className="flex items-center gap-2">
                <Wand2 className="h-6 w-6" />
                <span>AI Command Suggester</span>
            </div>
        </AccordionTrigger>
        <AccordionContent className="pt-4">
            <Card>
                <CardHeader>
                    <CardTitle>Describe your task</CardTitle>
                    <CardDescription>
                        Can't find a command? Describe what you want to do, and our AI assistant will suggest the right command for you. For example: "find all text files in my downloads folder that were modified in the last 2 days".
                    </CardDescription>
                </CardHeader>
                <form 
                    ref={formRef}
                    action={formAction}
                >
                    <CardContent>
                        <Textarea
                            name="taskDescription"
                            placeholder="e.g., How do I list all running processes and filter for 'python'?"
                            rows={3}
                            required
                            minLength={10}
                        />
                    </CardContent>
                    <CardFooter className="flex justify-between items-center">
                        <SubmitButton />
                        {state.data && (
                            <div className="flex-grow ml-4 bg-muted p-4 rounded-md relative group font-code">
                                <code>{state.data}</code>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                                    onClick={handleCopyToClipboard}
                                    type="button"
                                >
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                    </CardFooter>
                </form>
            </Card>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
