import { useNavigate } from "react-router-dom";
import "./ActionButtons.css";
// Import the PDF file from src folder
import resumePdf from "../DeevanKumar_Frontend_Resume.pdf 1.pdf";

function ActionButtons() {

    const navigate = useNavigate(false);
    const handleResumeClick = async (e) => {
        e.preventDefault();
        try {
            // Fetch the imported PDF file
            const response = await fetch(resumePdf);

            if (!response.ok) {
                throw new Error('Failed to fetch resume');
            }

            const blob = await response.blob();

            // Verify blob is not empty
            if (blob.size === 0) {
                throw new Error('PDF file is empty');
            }

            // Create download link
            const blobUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = 'Deevan_Kumar_Resume.pdf';
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();

            // Clean up
            setTimeout(() => {
                document.body.removeChild(link);
                window.URL.revokeObjectURL(blobUrl);
            }, 100);
        } catch (error) {
            console.error('Error downloading resume:', error);
            alert('Failed to download resume. Please check the console for details.');
        }
    };

    const handleKnowMoreClick = (e) => {
        navigate('/about');
    };

    return (
        <div className="action-buttons">
            <button onClick={handleResumeClick} className="resume-button">Resume</button>
            <a href="" className="know-more-button" onClick={handleKnowMoreClick}>Know More &gt;</a>
        </div>
    );
}

export default ActionButtons;

