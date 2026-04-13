import logo from './logo.svg';
import './App.css';
import Form from "react-bootstrap/Form"
import Button from "react-bootstrap/Button"
import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react';
import Dropdown  from 'react-bootstrap/';
function App() {
  const [value, setValue] = useState(50); 

  const handvalue = (e) => {
    setValue(e.target.value);
  }
  return (
   <div>
   <Form className='m-5'>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" />
        <Form.Text className="text-muted">
          We'll never share your email with anyone else.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" />
      </Form.Group>
      <Dropdown>
      <Dropdown.Toggle variant="success" id="dropdown-basic">
        Dropdown Button
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
      <Form.Label>Interest</Form.Label>
        <Form.Check type="checkbox" label="AIML" />
        <Form.Check type="checkbox" label="Reading" />
        <Form.Check type="checkbox" label="Sports" />
      </Form.Group>
      <Form>
      <Form.Label>Gender</Form.Label>
        <Form.Check
          type='radio'
          label='Male'
          name='gender'
          id='male'
        />
        <Form.Check
          type='radio'
          label='Female'
          name='gender'
          id='female'
        />
        <Form.Check
          type='radio'
          label='Other'
          name='gender'
          id='other'
        />
      </Form>
      <Form style={{ display: 'flex', alignItems: 'center' }}>
        <Form.Label >Rating: {value}</Form.Label>
        <Form.Range
          min={1}
          max={100}
          step={1}
          value={value}
          onChange={handvalue}
        />
        <h6>{value}</h6>
      </Form>
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>
   </div>
  );
}

export default App;
