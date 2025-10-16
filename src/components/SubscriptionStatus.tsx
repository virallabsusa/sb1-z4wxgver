import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { CheckCircle, Clock, XCircle } from 'lucide-react';

interface Subscription {
  subscription_status: string;
  price_id: string;
  current_period_end: number;
  cancel_at_period_end: boolean;
}

export function SubscriptionStatus() {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubscription();
  }, []);

  const fetchSubscription = async () => {
    try {
      const { data, error } = await supabase
        .from('stripe_user_subscriptions')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching subscription:', error);
      } else if (data) {
        setSubscription(data);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!subscription || subscription.subscription_status === 'canceled') {
    return (
      <div className="bg-gray-50 rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center">
          <XCircle className="h-5 w-5 text-gray-400 mr-2" />
          <span className="text-gray-600">No active subscription</span>
        </div>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'trialing':
        return <Clock className="h-5 w-5 text-blue-500" />;
      default:
        return <XCircle className="h-5 w-5 text-red-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'trialing':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      default:
        return 'text-red-600 bg-red-50 border-red-200';
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString();
  };

  return (
    <div className={`rounded-lg shadow-md p-6 border ${getStatusColor(subscription.subscription_status)}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          {getStatusIcon(subscription.subscription_status)}
          <span className="ml-2 font-semibold">Holy Mate™ Subscription</span>
        </div>
        <span className="text-sm font-medium capitalize">
          {subscription.subscription_status}
        </span>
      </div>
      
      {subscription.current_period_end && (
        <div className="text-sm">
          <p>
            {subscription.cancel_at_period_end ? 'Expires' : 'Renews'} on{' '}
            <span className="font-medium">
              {formatDate(subscription.current_period_end)}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}