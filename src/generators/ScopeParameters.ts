import { ApiParameter } from '../interfaces/ApiParameter';

/** Space-separated scope lists are identified only by their prose. */
export function isSpaceSeparatedScopes(param: ApiParameter): boolean {
  return (
    /^scopes?$/.test(param.name) &&
    /separated by spaces|space[- ]separated/i.test(param.description ?? '')
  );
}
