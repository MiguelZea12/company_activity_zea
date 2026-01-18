
    export type RemoteKeys = 'moduleUser/User';
    type PackageType<T> = T extends 'moduleUser/User' ? typeof import('moduleUser/User') :any;