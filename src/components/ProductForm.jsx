import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { toast } from 'react-toastify';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 2rem auto;
  max-width: 400px;
`;

const Input = styled.input`
  padding: 0.5rem;
  border: 1px solid #ccc;
`;

const Textarea = styled.textarea`
  padding: 0.5rem;
  border: 1px solid #ccc;
`;

const Button = styled.button`
  background-color: #333;
  color: white;
  border: none;
  padding: 0.5rem;
  cursor: pointer;
`;

export default function ProductForm({ productoEditado, onGuardar }) {
    const [formulario, setFormulario] = useState({
        title: '', price: '', image: '', description: ''
    });

    useEffect(() => {
        if (productoEditado) setFormulario(productoEditado);
    }, [productoEditado]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormulario({ ...formulario, [name]: value });
    };

    const validar = () => {
        if (!formulario.title || !formulario.price || !formulario.image) {
            toast.error('Todos los campos son obligatorios');
            return false;
        }
        return true;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validar()) return;
        onGuardar(formulario);
        setFormulario({ title: '', price: '', image: '', description: '' });
        toast.success(productoEditado ? 'Producto actualizado' : 'Producto agregado');
    };

    return (
        <Form onSubmit={handleSubmit}>
            <Input name="title" value={formulario.title} onChange={handleChange} placeholder="Nombre" required />
            <Input name="price" value={formulario.price} onChange={handleChange} placeholder="Precio" required />
            <Input name="image" value={formulario.image} onChange={handleChange} placeholder="URL de imagen" required />
            <Textarea name="description" value={formulario.description} onChange={handleChange} placeholder="Descripción" />
            <Button type="submit">{productoEditado ? 'Actualizar' : 'Agregar'}</Button>
        </Form>
    );
}