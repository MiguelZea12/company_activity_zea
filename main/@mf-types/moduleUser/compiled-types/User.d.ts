import React from 'react';
interface User {
    id: number;
    name: string;
    role: string;
    email: string;
    department: string;
    status: 'active' | 'inactive';
}
declare const User: React.FC;
export default User;
