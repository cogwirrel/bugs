import { Api } from ':router-test/common-constructs';
import { Stack, StackProps } from 'aws-cdk-lib';
import { Construct } from 'constructs';

export class ApplicationStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    new Api(this, 'Api', {
      integrations: Api.defaultIntegrations(this).build(),
    });
  }
}
