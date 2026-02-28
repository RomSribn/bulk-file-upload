import { BulkUploadWidget } from '../../../widgets/bulk-upload-widget';
import './bulk-upload-page.css';

export function BulkUploadPage() {
  const handleComplete = () => {
    console.log('Bulk upload completed');
  };
  
  return (
    <div className="bulk-upload-page">
      <div className="bulk-upload-page__container">
        <BulkUploadWidget onComplete={handleComplete} />
      </div>
    </div>
  );
}