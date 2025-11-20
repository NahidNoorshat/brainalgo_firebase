'use client';

import { useState } from 'react';
import { Wand2, Loader2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getPersonalizedContent } from '@/lib/actions';
import type { PersonalizeContentOutput } from '@/ai/flows/personalize-content';
import { Badge } from './ui/badge';

const interests = ['Website Development', 'Mobile App Creation', 'Digital Marketing', 'Branding'];

export function AIPersonalization() {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<PersonalizeContentOutput | null>(null);

  const handleInterestClick = async (interest: string) => {
    setLoading(true);
    setRecommendations(null);
    const result = await getPersonalizedContent(interest);
    if (result.success && result.data) {
      setRecommendations(result.data);
    } else {
      console.error(result.error);
    }
    setLoading(false);
  };

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full">
            <Wand2 className="h-6 w-6" />
          </div>
          <CardTitle className="font-headline text-2xl">Personalized For You</CardTitle>
        </div>
        <p className="text-muted-foreground pt-2">
          Click an interest below and let our AI suggest content tailored to your needs.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {interests.map((interest) => (
            <Button key={interest} variant="outline" onClick={() => handleInterestClick(interest)} disabled={loading}>
              {interest}
            </Button>
          ))}
        </div>

        {loading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Our AI is thinking...</p>
          </div>
        )}

        {recommendations && (
          <div className="grid md:grid-cols-2 gap-6 pt-4 animate-in fade-in-50 duration-500">
            <div>
              <h3 className="font-semibold mb-3">Suggested Services</h3>
              <ul className="space-y-2">
                {recommendations.suggestedServices.map((service) => (
                  <li key={service} className="flex items-center gap-2 text-sm">
                    <ArrowRight className="h-4 w-4 text-accent" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Suggested Case Studies</h3>
              <ul className="space-y-2">
                {recommendations.suggestedCaseStudies.map((study) => (
                  <li key={study} className="flex items-center gap-2 text-sm">
                    <ArrowRight className="h-4 w-4 text-accent" />
                    <span>{study}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
