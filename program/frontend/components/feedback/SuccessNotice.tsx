import { CheckCircle2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function SuccessNotice({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <Alert className="border-brand/40 bg-brand/10">
      <CheckCircle2 className="text-brand" />
      <AlertTitle className="text-brand">{title}</AlertTitle>
      {children && <AlertDescription>{children}</AlertDescription>}
    </Alert>
  );
}