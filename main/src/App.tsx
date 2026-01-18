import React, { Suspense, lazy, useState } from "react";
import ReactDOM from "react-dom/client";
import styled from "styled-components";
import { MdDashboard, MdInventory, MdPeople, MdMenu, MdClose } from 'react-icons/md';

import "./index.css";

// Importar microfrontends remotos
const Products = lazy(() => import("moduleProducts/Products"));
const User = lazy(() => import("moduleUser/User"));

const AppWrapper = styled.div`
  display: flex;
  height: 100vh;
  background: #f9fafb;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
`;

const Sidebar = styled.aside<{ isOpen: boolean }>`
  width: 260px;
  background: #ffffff;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease;

  @media (max-width: 768px) {
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    z-index: 100;
    transform: ${props => props.isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  }
`;

const SidebarHeader = styled.div`
  padding: 24px 20px;
  border-bottom: 1px solid #e5e7eb;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const LogoText = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #111827;
`;

const Nav = styled.nav`
  flex: 1;
  padding: 20px 12px;
  overflow-y: auto;
`;

const NavSection = styled.div`
  margin-bottom: 24px;
`;

const NavLabel = styled.div`
  padding: 0 12px 8px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: #9ca3af;
  letter-spacing: 0.5px;
`;

const NavItem = styled.button<{ active?: boolean }>`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: none;
  background: ${props => props.active ? '#eff6ff' : 'transparent'};
  color: ${props => props.active ? '#3b82f6' : '#6b7280'};
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
  margin-bottom: 4px;

  &:hover {
    background: ${props => props.active ? '#eff6ff' : '#f3f4f6'};
    color: ${props => props.active ? '#3b82f6' : '#111827'};
  }
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  font-size: 20px;
`;

const MainContent = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const TopBar = styled.header`
  height: 64px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  padding: 0 24px;
  gap: 16px;
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #6b7280;
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
    color: #111827;
  }

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
  }
`;

const PageTitle = styled.h1`
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin: 0;
`;

const ContentArea = styled.div`
  flex: 1;
  overflow-y: auto;
  background: #f9fafb;
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px;
  color: #6b7280;
  font-size: 14px;
`;

const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

const ErrorBoundaryContainer = styled.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  padding: 20px;
  margin: 20px;
  color: #991b1b;
`;

const Overlay = styled.div<{ isOpen: boolean }>`
  display: none;

  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'block' : 'none'};
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 99;
  }
`;

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorBoundaryContainer>
          <h3 style={{ margin: '0 0 8px 0' }}>Error al cargar el módulo</h3>
          <p style={{ margin: 0, fontSize: '14px' }}>{this.state.error?.message}</p>
        </ErrorBoundaryContainer>
      );
    }

    return this.props.children;
  }
}

type ViewType = 'dashboard' | 'products' | 'users';

const App = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getPageTitle = () => {
    switch (currentView) {
      case 'products': return 'Productos';
      case 'users': return 'Usuarios';
      default: return 'Dashboard';
    }
  };

  return (
    <AppWrapper>
      <Overlay isOpen={sidebarOpen} onClick={() => setSidebarOpen(false)} />
      
      <Sidebar isOpen={sidebarOpen}>
        <SidebarHeader>
          <Logo>
            <LogoIcon>
              <MdDashboard size={24} />
            </LogoIcon>
            <LogoText>Enterprise App</LogoText>
          </Logo>
        </SidebarHeader>

        <Nav>
          <NavSection>
            <NavLabel>Principal</NavLabel>
            <NavItem 
              active={currentView === 'dashboard'} 
              onClick={() => { setCurrentView('dashboard'); setSidebarOpen(false); }}
            >
              <IconWrapper><MdDashboard /></IconWrapper>
              Dashboard
            </NavItem>
          </NavSection>

          <NavSection>
            <NavLabel>Módulos</NavLabel>
            <NavItem 
              active={currentView === 'products'} 
              onClick={() => { setCurrentView('products'); setSidebarOpen(false); }}
            >
              <IconWrapper><MdInventory /></IconWrapper>
              Productos
            </NavItem>
            <NavItem 
              active={currentView === 'users'} 
              onClick={() => { setCurrentView('users'); setSidebarOpen(false); }}
            >
              <IconWrapper><MdPeople /></IconWrapper>
              Usuarios
            </NavItem>
          </NavSection>
        </Nav>
      </Sidebar>

      <MainContent>
        <TopBar>
          <MenuButton onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
          </MenuButton>
          <PageTitle>{getPageTitle()}</PageTitle>
        </TopBar>

        <ContentArea>
          {currentView === 'dashboard' && (
            <div style={{ padding: '32px' }}>
              <h2 style={{ color: '#111827', fontSize: '24px', fontWeight: '600', marginBottom: '8px' }}>
                Bienvenido al Sistema
              </h2>
              <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '24px' }}>
                Selecciona un módulo del menú lateral para comenzar
              </p>
            </div>
          )}

          {currentView === 'products' && (
            <ErrorBoundary>
              <Suspense fallback={
                <LoadingContainer>
                  <Spinner />
                </LoadingContainer>
              }>
                <Products />
              </Suspense>
            </ErrorBoundary>
          )}

          {currentView === 'users' && (
            <ErrorBoundary>
              <Suspense fallback={
                <LoadingContainer>
                  <Spinner />
                </LoadingContainer>
              }>
                <User />
              </Suspense>
            </ErrorBoundary>
          )}
        </ContentArea>
      </MainContent>
    </AppWrapper>
  );
};

const root = ReactDOM.createRoot(document.getElementById("app") as HTMLElement);

root.render(<App />);