import React, { useState } from 'react';
import { JsonForms } from '@jsonforms/react';
import './App.css';
import { person } from '@jsonforms/examples';
import {
  materialRenderers,
  materialCells,
} from '@jsonforms/material-renderers';
import Editor from '@monaco-editor/react';

const initialSchema = person.schema;
const initialUISchema = person.uischema;
const initialData = person.data;

function App() {
  const [schema, setSchema] = useState(initialSchema);
  const [uischema, setUISchema] = useState(initialUISchema);
  const [data, setData] = useState(initialData);
  const [activeTab, setActiveTab] = useState('schema');
  
  // 用于 textarea 的字符串状态 
  const [schemaText, setSchemaText] = useState(JSON.stringify(initialSchema, null, 2));
  const [uischemaText, setUISchemaText] = useState(JSON.stringify(initialUISchema, null, 2));
  const [dataText, setDataText] = useState(JSON.stringify(initialData, null, 2));
  
  // 处理编辑器变化并尝试解析 JSON
  const handleSchemaChange = (value) => {
    setSchemaText(value);
    try {
      const parsed = JSON.parse(value);
      setSchema(parsed);
    } catch (err) {
      // 忽略解析错误，等待用户完成输入
    }
  };
  
  const handleUISchemaChange = (value) => {
    setUISchemaText(value);
    try {
      const parsed = JSON.parse(value);
      setUISchema(parsed);
    } catch (err) {
      // 忽略解析错误，等待用户完成输入
    }
  };
  
  const handleDataChange = (value) => {
    setDataText(value);
    try {
      const parsed = JSON.parse(value);
      setData(parsed);
    } catch (err) {
      // 忽略解析错误，等待用户完成输入
    }
  };
  
  // 当表单数据变化时，同步更新 textarea 的文本
  const handleFormChange = ({ data: newData }) => {
    setData(newData);
    setDataText(JSON.stringify(newData, null, 2));
  };

  return (
    <div className='App'>
      <div className='form-container'>
        <JsonForms
          schema={schema}
          uischema={uischema}
          data={data}
          renderers={materialRenderers}
          cells={materialCells}
          onChange={handleFormChange}
        />
      </div>

      <div className='tab-container'>
        <div className='tab-header'>
          <button
            className={`tab-button ${activeTab === 'schema' ? 'active' : ''}`}
            onClick={() => setActiveTab('schema')}
          >
            Schema
          </button>
          <button
            className={`tab-button ${activeTab === 'uischema' ? 'active' : ''}`}
            onClick={() => setActiveTab('uischema')}
          >
            UISchema
          </button>
          <button
            className={`tab-button ${activeTab === 'data' ? 'active' : ''}`}
            onClick={() => setActiveTab('data')}
          >
            Data
          </button>
        </div>

        <div className='tab-content'>
          {activeTab === 'schema' && (
            <div className='tab-panel'>
              <Editor
                height="100%"
                defaultLanguage="json"
                value={schemaText}
                onChange={handleSchemaChange}
                theme="vs-light"
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 2,
                  formatOnPaste: true,
                  formatOnType: true,
                }}
              />
            </div>
          )}

          {activeTab === 'uischema' && (
            <div className='tab-panel'>
              <Editor
                height="100%"
                defaultLanguage="json"
                value={uischemaText}
                onChange={handleUISchemaChange}
                theme="vs-light"
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 2,
                  formatOnPaste: true,
                  formatOnType: true,
                }}
              />
            </div>
          )}

          {activeTab === 'data' && (
            <div className='tab-panel'>
              <Editor
                height="100%"
                defaultLanguage="json"
                value={dataText}
                onChange={handleDataChange}
                theme="vs-light"
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 2,
                  formatOnPaste: true,
                  formatOnType: true,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
