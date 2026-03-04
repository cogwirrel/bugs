import { Api } from ':router-test/common-constructs';
import { Stack, StackProps } from 'aws-cdk-lib';
import { HttpIntegration } from 'aws-cdk-lib/aws-apigateway';
import { PolicyStatement } from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class ApplicationStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const x = new Api(this, 'Api', {
      integrations: Api.defaultIntegrations(this)
        .withOverrides({
          echo: {
            integration: new HttpIntegration('https://github.com/'),
            banana: 'string',
          },
          foo: {
            integration: new HttpIntegration('https://github.com/'),
            f: 'string',
          },
        })
        .build(),
    });

    x.integrations.$router.handler.addToRolePolicy(
      new PolicyStatement({
        actions: ['bedrock:*'],
        resources: ['*'],
      }),
    );
  }
}
