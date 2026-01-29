import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './Main.css';
import { Image } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';
import { useMain } from './useMain';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import {useNavigate} from 'react-router-dom';


const Main = () => {
    const navigate = useNavigate();

    const handleLogout = () =>{
      localStorage.removeItem('token');
      navigate('/login');
    };

    const handleGoHome = () => {
      fetchDocuments();
      navigate('/main');
    };

    const {documents, loading, error, fetchDocuments} = useMain();
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
      title: '',
      content: '',
      status: 'Черновик',
    });

    const handleShow = () => setShowModal(true);
    const handleClose = () => setShowModal(false);

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      
      try {
        const form = new FormData();
        form.append('title', formData.title);
        form.append('content', formData.content);
        form.append('status', formData.status);
        if (formData.file) {
          form.append('file', formData.file);
        }
      
        // если нужны userId, departamenId, documentTypeId, тоже добавь сюда:
        // form.append('userId', userId);
        // form.append('departamenId', departamenId);
        // form.append('documentTypeId', documentTypeId);

        const token = localStorage.getItem('token');
      
        const res = await fetch('http://localhost:5000/api/documents', {
          method: 'POST',
          headers:{
            Authorization:`Bearer ${token}`,
          },
          body: form,
        });
      
          if (!res.ok) {
            const errorText = await res.text();
            throw new Error(`Ошибка сохранения документа: ${errorText}`);
          }
      
        const data = await res.json();
        console.log('Документ сохранён:', data);

        fetchDocuments();
        handleClose();
      
        // TODO: обновить список документов после сохранения
      } catch (err) {
        console.error(err);
        alert('Ошибка при сохранении документа');
      }      
    };

    const handleDelete = async (id) => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/documents/${id}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) throw new Error('Ошибка при удалении документа');
        alert('Документ удалён');
        window.location.reload(); // Или обнови состояние, чтобы перерисовать список
      } catch (err) {
        console.error(err);
        alert('Ошибка при удалении документа');
      }
    };

    return (
      
        <>
            <Navbar expand="lg" className="header">
                <Container>
                  <Navbar.Brand href="#home"><Image src="/icon3.png" rounded/></Navbar.Brand>
                  <Navbar.Toggle aria-controls="responsive-navbar-nav"/>
                  <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="me-auto">
                      <Nav.Link className="header-link" onClick={handleGoHome}>Главная</Nav.Link>
                      <NavDropdown className="header-link custom-dropdown" title="Документы" id="navbarScrollingDropdown">
                          <NavDropdown.Item href="#" className="dropdown-item-custom" >Посмотреть все</NavDropdown.Item>
                          <NavDropdown.Item href="#" className="dropdown-item-custom" onClick={handleShow}>Создать</NavDropdown.Item>
                      </NavDropdown>  

                       <NavDropdown className="header-link custom-dropdown" title="Профиль" id="navbarScrollingDropdown">
                          <NavDropdown.Item href="#" className="dropdown-item-custom" >Личный кабинет</NavDropdown.Item>
                          <NavDropdown.Item href="#" className="dropdown-item-custom" onClick={handleLogout}>Выйти</NavDropdown.Item>
                      </NavDropdown>                   
                    </Nav>
                  </Navbar.Collapse>                  
                </Container>
            </Navbar>
            <Container className="mt-4">
              {loading && <Spinner animation="border" />}
              {error && <Alert variant="danger">{error}</Alert>}

              <div className="card-list">
                {documents.map(doc => {
                  const file = doc.files && doc.files.length > 0 ? doc.files[0] : null;
                  const filePath = file ? file.file_path : null;
                  return (                
                    <Card className="document-card" key={doc.id}>
                      <Card.Body  className="d-flex flex-column">
                        <Card.Title>{doc.title || 'Название документа'}</Card.Title>
                        <Card.Text>{doc.content || 'Описание недоступно'}</Card.Text>
                        <div className="d-flex justify-content-between align-items-center mt-3">
                          {filePath ? (  
                          <a href={`http://localhost:5000/static/${filePath}`} target="_blank" rel="noopener noreferrer"  className="btn btn-link">
                            Скачать
                          </a>
                          ):(<span>Файл не загружен</span>
                        )}
                           <Button className="btn-delete" onClick={() => handleDelete(doc.id)}>
                            Удалить
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>  
                  )                
                })}
              </div>
            </Container> 

            <Modal show={showModal} onHide={handleClose} centered>
              <Modal.Header closeButton>
                <Modal.Title >Создание документа</Modal.Title>
              </Modal.Header >
              <Form onSubmit={handleSubmit}>
                <Modal.Body>
                  <Form.Group className="mb-3">
                    <Form.Label>Название</Form.Label>
                    <Form.Control
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                          
                  <Form.Group className="mb-3">
                    <Form.Label>Содержание</Form.Label>
                    <Form.Control
                      as="textarea"
                      name="content"
                      rows={3}
                      value={formData.content}
                      onChange={handleChange}
                    />
                  </Form.Group>
                          
                  <Form.Group className="mb-3">
                    <Form.Label>Статус</Form.Label>
                    <Form.Select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="Черновик">Черновик</option>
                      <option value="Готов">Готов</option>
                      <option value="Отклонен">Отклонен</option>
                    </Form.Select>
                  </Form.Group>
                  <Form.Group className="mb-3">
                  <Form.Label>Файл</Form.Label>
                    <Form.Control
                      type="file"
                      name="file"
                      onChange={(e) => setFormData(prev => ({ ...prev, file: e.target.files[0] }))}
                    />
                  </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="dark" onClick={handleClose}>Отмена</Button>
                  <Button variant="primary" type="submit">Сохранить</Button>
                </Modal.Footer>
              </Form>
            </Modal>   
        </>
    );
};

export default Main;