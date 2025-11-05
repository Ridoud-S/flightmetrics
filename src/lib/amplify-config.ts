// src/lib/amplify-config.ts
import { Amplify } from 'aws-amplify';
import awsconfig from '@/aws-exports';

export function configureAmplify() {
  Amplify.configure(awsconfig, { ssr: true });
}

// Para usar en componentes client
export function getAmplifyConfig() {
  return awsconfig;
}