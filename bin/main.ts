#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import 'source-map-support/register';
import { ZenithGuarderX } from '../lib/zenith-guarder-x';

const app = new cdk.App();
const stack = new ZenithGuarderX(app, 'ZenithGuarderX', {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
});
app.synth();


