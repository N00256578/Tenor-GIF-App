import { Container, Row, Col } from 'react-bootstrap';
import GIFViewer from './components/GifViewer';
import './assets/app.css';

export default function App() {
  return (
    <Container className='mt-5'>
      <Row>
        <Col>
          <GIFViewer />
        </Col>
      </Row>
    </Container>
  );
}