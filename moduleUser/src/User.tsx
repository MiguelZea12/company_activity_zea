import React from 'react';
import styled from 'styled-components';
import { MdPeople, MdEmail, MdBusiness, MdCheckCircle, MdCancel, MdEdit } from 'react-icons/md';

const UserContainer = styled.div`
  padding: 0;
  background: #ffffff;
`;

const Header = styled.div`
  padding: 24px 32px;
  border-bottom: 1px solid #e5e7eb;
  background: #ffffff;
`;

const Title = styled.h2`
  color: #111827;
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Subtitle = styled.p`
  color: #6b7280;
  font-size: 14px;
  margin: 0;
`;

const UserList = styled.div`
  padding: 32px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
`;

// Componente PerfilUsuario según requisitos de la actividad
export const PerfilUsuario = styled.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #8b5cf6;
    box-shadow: 0 4px 12px rgba(139, 92, 246, 0.1);
  }
`;

const UserHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  gap: 16px;
`;

const Avatar = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  font-weight: 600;
  flex-shrink: 0;
`;

const UserInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const UserName = styled.h3`
  color: #111827;
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 4px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const UserRole = styled.p`
  color: #8b5cf6;
  font-size: 13px;
  margin: 0;
  font-weight: 500;
`;

const UserDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const DetailRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #6b7280;
  font-size: 14px;
`;

const DetailIcon = styled.div`
  color: #9ca3af;
  display: flex;
  align-items: center;
  flex-shrink: 0;
`;

const DetailText = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const UserFooter = styled.div`
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #f3f4f6;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StatusBadge = styled.div<{ status: 'active' | 'inactive' }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  background: ${props => props.status === 'active' ? '#ecfdf5' : '#fef2f2'};
  color: ${props => props.status === 'active' ? '#059669' : '#dc2626'};
`;

// Componente BotonEditar según requisitos de la actividad
export const BotonEditar = styled.button`
  background-color: #007bff;
  color: white;
  padding: 10px 16px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;

  &:hover {
    background-color: #0056b3;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 123, 255, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

interface User {
  id: number;
  name: string;
  role: string;
  email: string;
  department: string;
  status: 'active' | 'inactive';
}

const users: User[] = [
  {
    id: 1,
    name: 'Ana García',
    role: 'Desarrolladora Frontend',
    email: 'ana.garcia@company.com',
    department: 'Tecnología',
    status: 'active'
  },
  {
    id: 2,
    name: 'Carlos López',
    role: 'Backend Engineer',
    email: 'carlos.lopez@company.com',
    department: 'Tecnología',
    status: 'active'
  },
  {
    id: 3,
    name: 'María Rodríguez',
    role: 'UX Designer',
    email: 'maria.rodriguez@company.com',
    department: 'Diseño',
    status: 'inactive'
  },
  {
    id: 4,
    name: 'Juan Martínez',
    role: 'Product Manager',
    email: 'juan.martinez@company.com',
    department: 'Producto',
    status: 'active'
  }
];

const User: React.FC = () => {
  const handleEditar = (userName: string) => {
    alert(`Editar perfil de: ${userName}`);
  };

  return (
    <UserContainer>
      <Header>
        <Title>
          <MdPeople size={28} color="#8b5cf6" />
          Equipo de Trabajo
        </Title>
        <Subtitle>Gestión de recursos humanos y equipos</Subtitle>
      </Header>
      <UserList>
        {users.map(user => (
          <PerfilUsuario key={user.id}>
            <UserHeader>
              <Avatar>{user.name.charAt(0)}</Avatar>
              <UserInfo>
                <UserName>{user.name}</UserName>
                <UserRole>{user.role}</UserRole>
              </UserInfo>
            </UserHeader>
            <UserDetails>
              <DetailRow>
                <DetailIcon>
                  <MdEmail size={18} />
                </DetailIcon>
                <DetailText>{user.email}</DetailText>
              </DetailRow>
              <DetailRow>
                <DetailIcon>
                  <MdBusiness size={18} />
                </DetailIcon>
                <DetailText>{user.department}</DetailText>
              </DetailRow>
            </UserDetails>
            <UserFooter>
              <StatusBadge status={user.status}>
                {user.status === 'active' ? <MdCheckCircle size={16} /> : <MdCancel size={16} />}
                {user.status === 'active' ? 'Activo' : 'Inactivo'}
              </StatusBadge>
              <BotonEditar onClick={() => handleEditar(user.name)}>
                <MdEdit size={16} />
                Editar
              </BotonEditar>
            </UserFooter>
          </PerfilUsuario>
        ))}
      </UserList>
    </UserContainer>
  );
};

export default User;
