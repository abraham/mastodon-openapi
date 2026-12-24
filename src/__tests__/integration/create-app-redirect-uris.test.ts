import { MethodParser } from '../../parsers/MethodParser';
import { EntityParser } from '../../parsers/EntityParser';
import { OpenAPIGenerator } from '../../generators/OpenAPIGenerator';

describe('CreateApp redirect_uris', () => {
  test('should output redirect_uris as a URI or array of URIs for createApp operation', () => {
    const methodParser = new MethodParser();
    const entityParser = new EntityParser();

    const entities = entityParser.parseAllEntities();
    const methodFiles = methodParser.parseAllMethods();

    const generator = new OpenAPIGenerator();
    const spec = generator.generateSchema(entities, methodFiles);

    // Find the createApp operation (POST /api/v1/apps)
    const appsPath = spec.paths['/api/v1/apps'];
    expect(appsPath).toBeDefined();
    expect(appsPath.post).toBeDefined();

    // Check the request body schema
    const requestBody = appsPath.post!.requestBody as any;
    expect(requestBody).toBeDefined();
    expect(requestBody.content).toBeDefined();
    expect(requestBody.content['application/json']).toBeDefined();

    const schema = requestBody.content['application/json'].schema as any;
    expect(schema).toBeDefined();
    expect(schema.properties).toBeDefined();

    const redirectUrisProperty = schema.properties.redirect_uris;
    expect(redirectUrisProperty).toBeDefined();
    expect(redirectUrisProperty.type).toBeUndefined();
    expect(redirectUrisProperty.oneOf).toEqual([
      { type: 'string', format: 'uri' },
      { type: 'array', items: { type: 'string', format: 'uri' } },
    ]);

    // Verify the description is preserved
    expect(redirectUrisProperty.description).toContain(
      'Where the user should be redirected after authorization'
    );
  });
});
