import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Welcome = () => (
  <Card>
    <CardHeader className="px-4">
      <CardTitle>Welcome to Brightline CRM</CardTitle>
    </CardHeader>
    <CardContent className="px-4">
      <p className="text-sm mb-4">
        Brightline Solutions uses this CRM to track contacts, companies and
        deals in one place.
      </p>
      <p className="text-sm mb-4">
        This is a practice environment with sample data. It resets on reload.
      </p>
      <p className="text-sm">
        Built on{" "}
        <a
          href="https://marmelab.com/atomic-crm"
          className="underline hover:no-underline"
        >
          Atomic CRM
        </a>{" "}
        by Marmelab (MIT license).
      </p>
    </CardContent>
  </Card>
);
