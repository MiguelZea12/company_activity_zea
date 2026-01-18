
    export type RemoteKeys = 'moduleProducts/Products';
    type PackageType<T> = T extends 'moduleProducts/Products' ? typeof import('moduleProducts/Products') :any;