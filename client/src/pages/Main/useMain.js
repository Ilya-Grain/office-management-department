import { useEffect, useState } from 'react';

export const useMain = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDocuments = async () => {
    setLoading(true);
    try{ 
      const res = await fetch('http://localhost:5000/api/documents?page=1&limit=10');
      if(!res.ok) throw new Error('Ошибка загрузки документов');
      const data = await res.json();      
      setDocuments(data.rows || []);        
      }catch(err){
        console.error('Ошибка загрузки документов:', err);
        setError('Ошибка загрузки документов');
      }finally{
        setLoading(false);
      }
      };
      useEffect(() =>{
        fetchDocuments();
      }, []);
          

  return {
    documents,
    loading,
    error,
    fetchDocuments,
  };
};
