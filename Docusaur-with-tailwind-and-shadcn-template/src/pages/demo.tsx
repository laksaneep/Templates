import React from "react";
import Layout from "@theme/Layout";
import { Button } from "@site/src/components/ui/button";

export default function Demo(): JSX.Element {
  return (
    <Layout
      title="Tailwind CSS + shadcn/ui Demo"
      description="Demo page showing Tailwind CSS v4 and shadcn/ui integration"
    >
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-foreground">
            Tailwind CSS v4 + shadcn/ui Demo
          </h1>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 border rounded-lg bg-card text-card-foreground">
              <h2 className="text-xl font-semibold mb-4">shadcn/ui Buttons</h2>
              <div className="space-y-2">
                <Button>Default Button</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
            </div>

            <div className="p-6 border rounded-lg bg-card text-card-foreground">
              <h2 className="text-xl font-semibold mb-4">Tailwind Utilities</h2>
              <div className="space-y-2">
                <div className="p-3 bg-primary text-primary-foreground rounded">
                  Primary Background
                </div>
                <div className="p-3 bg-secondary text-secondary-foreground rounded">
                  Secondary Background
                </div>
                <div className="p-3 bg-muted text-muted-foreground rounded">
                  Muted Background
                </div>
              </div>
            </div>

            <div className="p-6 border rounded-lg bg-card text-card-foreground">
              <h2 className="text-xl font-semibold mb-4">Responsive Grid</h2>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-12 bg-chart-1 rounded"></div>
                <div className="h-12 bg-chart-2 rounded"></div>
                <div className="h-12 bg-chart-3 rounded"></div>
                <div className="h-12 bg-chart-4 rounded"></div>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 border rounded-lg bg-card text-card-foreground">
            <h2 className="text-2xl font-semibold mb-4">
              Typography & Spacing
            </h2>
            <p className="text-muted-foreground mb-4">
              This demonstrates Tailwind CSS v4 working alongside Docusaurus's
              Infima CSS framework. The integration preserves Docusaurus's
              styling while adding Tailwind utilities.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
