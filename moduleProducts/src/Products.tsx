import React from 'react';
import styled from 'styled-components';
import { MdInventory, MdAttachMoney, MdCheckCircle, MdCancel, MdShoppingCart } from 'react-icons/md';

const ProductsContainer = styled.div`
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

const ProductList = styled.div`
  padding: 32px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
`;

// Componente CardProducto según requisitos de la actividad
export const CardProducto = styled.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.1);
  }
`;

const ProductHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 16px;
`;

const ProductName = styled.h3`
  color: #111827;
  font-size: 18px;
  font-weight: 600;
  margin: 0;
`;

const PriceTag = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  color: #3b82f6;
  font-size: 20px;
  font-weight: 700;
`;

const ProductDescription = styled.p`
  color: #6b7280;
  font-size: 14px;
  line-height: 1.6;
  margin: 0 0 16px 0;
`;

const ProductFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid #f3f4f6;
  gap: 12px;
`;

const StockBadge = styled.div<{ inStock: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  background: ${props => props.inStock ? '#ecfdf5' : '#fef2f2'};
  color: ${props => props.inStock ? '#059669' : '#dc2626'};
`;

const StockText = styled.span`
  color: #6b7280;
  font-size: 13px;
`;

// Componente BotonComprar según requisitos de la actividad
export const BotonComprar = styled.button`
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

  &:disabled {
    background-color: #94a3b8;
    cursor: not-allowed;
    transform: none;
  }
`;

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  stock: number;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Laptop Pro',
    price: 1299.99,
    description: 'Laptop de alto rendimiento para profesionales',
    stock: 15
  },
  {
    id: 2,
    name: 'Mouse Inalámbrico',
    price: 29.99,
    description: 'Mouse ergonómico con tecnología Bluetooth',
    stock: 50
  },
  {
    id: 3,
    name: 'Teclado Mecánico',
    price: 89.99,
    description: 'Teclado mecánico RGB para gaming',
    stock: 0
  },
  {
    id: 4,
    name: 'Monitor 4K',
    price: 449.99,
    description: 'Monitor ultra HD de 27 pulgadas',
    stock: 8
  }
];

const Products: React.FC = () => {
  const handleCompra = (productName: string) => {
    alert(`¡Producto "${productName}" agregado al carrito!`);
  };

  return (
    <ProductsContainer>
      <Header>
        <Title>
          <MdInventory size={28} color="#3b82f6" />
          Catálogo de Productos
        </Title>
        <Subtitle>Gestión y consulta de inventario de productos</Subtitle>
      </Header>
      <ProductList>
        {products.map(product => (
          <CardProducto key={product.id}>
            <ProductHeader>
              <ProductName>{product.name}</ProductName>
              <PriceTag>
                <MdAttachMoney size={20} />
                {product.price}
              </PriceTag>
            </ProductHeader>
            <ProductDescription>{product.description}</ProductDescription>
            <ProductFooter>
              <StockBadge inStock={product.stock > 0}>
                {product.stock > 0 ? <MdCheckCircle size={16} /> : <MdCancel size={16} />}
                {product.stock > 0 ? 'Disponible' : 'Agotado'}
              </StockBadge>
              {product.stock > 0 && (
                <StockText>{product.stock} unidades</StockText>
              )}
            </ProductFooter>
            <BotonComprar 
              disabled={product.stock === 0}
              onClick={() => handleCompra(product.name)}
              style={{ marginTop: '12px', width: '100%', justifyContent: 'center' }}
            >
              <MdShoppingCart size={18} />
              Comprar
            </BotonComprar>
          </CardProducto>
        ))}
      </ProductList>
    </ProductsContainer>
  );
};

export default Products;
