import { DynamoDBClient, GetItemCommand } from "@aws-sdk/client-dynamodb";

export const foo = () => {
  new DynamoDBClient().send(new GetItemCommand({ TableName: 'foo', Key: { } }));
};

foo();
