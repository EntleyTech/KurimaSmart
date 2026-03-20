
import React, { useState, useRef, useEffect } from 'react';
import Icon from './Icon';
import { generateContentWithImage } from '../services/geminiService';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import OfflineNotification from './OfflineNotification';

// New interface for structured results
interface PestIdResult {
    commonName: string;
    scientificName: string;
    description: string;
    controlMeasures: string;
    isUnstructured?: boolean;
    rawText?: string;
}

const MAX_FILE_SIZE_MB = 4;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            resolve(result.split(',')[1]); // Remove the data URL prefix
        };
        reader.onerror = error => reject(error);
    });
};

const PestIDPage: React.FC = () => {
    const isOnline = useOnlineStatus();
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<PestIdResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    
    // New state and refs for camera functionality
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    // Cleanup camera stream on component unmount
    useEffect(() => {
        return () => {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const handleFileSelect = () => {
        fileInputRef.current?.click();
    };

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            resetState();

            if (file.size > MAX_FILE_SIZE_BYTES) {
                setError(`Image file is too large. Please upload an image smaller than ${MAX_FILE_SIZE_MB}MB.`);
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
                return;
            }

            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };
    
    const closeCamera = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        setIsCameraOpen(false);
    };

    const resetState = () => {
        closeCamera();
        setImageFile(null);
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
        }
        setImagePreview(null);
        setIsLoading(false);
        setResult(null);
        setError(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    }

    const handleTakePhotoClick = async () => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            setError("Camera access is not supported by your browser.");
            return;
        }
        resetState();
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setIsCameraOpen(true);
        } catch (err) {
            console.error("Camera access error:", err);
            let userMessage = "Could not access the camera. Please try again or upload an image.";
            if (err instanceof DOMException) {
                switch (err.name) {
                    case 'NotAllowedError':
                        userMessage = "Camera access was denied. Please enable camera permissions in your browser settings to use this feature.";
                        break;
                    case 'NotFoundError':
                        userMessage = "No suitable camera was found on your device.";
                        break;
                    case 'NotReadableError':
                        userMessage = "The camera is currently in use by another application or there was a hardware error.";
                        break;
                    case 'OverconstrainedError':
                        userMessage = "The rear camera ('environment' facing) could not be accessed. Your device might not have one.";
                        break;
                    default:
                        userMessage = `An unexpected camera error occurred (${err.name}). Please try uploading a file.`;
                }
            }
            setError(userMessage);
        }
    };

    const handleCapture = () => {
        if (!videoRef.current) return;
        
        const canvas = document.createElement('canvas');
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const context = canvas.getContext('2d');
        if (!context) return;

        context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        
        canvas.toBlob(blob => {
            if (blob) {
                 if (blob.size > MAX_FILE_SIZE_BYTES) {
                    setError(`Captured image is too large (over ${MAX_FILE_SIZE_MB}MB). Please try again.`);
                    closeCamera();
                    return;
                }
                const file = new File([blob], `capture-${Date.now()}.jpg`, { type: 'image/jpeg' });
                setImageFile(file);
                setImagePreview(URL.createObjectURL(file));
            }
            closeCamera();
        }, 'image/jpeg', 0.9);
    };

    const handleIdentify = async () => {
        if (!imageFile) return;

        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const imageBase64 = await fileToBase64(imageFile);
            const prompt = `You are an expert agricultural pest and disease diagnostician for farmers in Zimbabwe. Analyze the provided image. Your response MUST be in markdown.

If you can identify the issue, your response MUST strictly follow this structure, using the exact headings. Do not add any other text before "**Common Name:**" or after "**Control Measures:**".

**Common Name:**
Identify the common name of the pest or disease. If unknown, state "Unknown".

**Scientific Name:**
Provide the scientific name. If unknown, state "N/A".

**Description:**
Give a brief description of its characteristics and the damage it causes.

**Control Measures:**
List actionable control measures (cultural, biological, chemical) suitable for a small-scale farmer.

If the image is unclear, not farm-related, or doesn't show a recognizable pest or disease, then your entire response MUST ONLY be a single paragraph politely stating that you cannot make an identification and asking for a clearer photo. Do not use the structured headings in that case.`;
            
            const responseText = await generateContentWithImage(prompt, imageBase64, imageFile.type);
            
            const sections = {
                commonName: responseText.match(/\*\*Common Name:\*\*\s*([\s\S]*?)(?=\*\*Scientific Name:\*\*|$)/i),
                scientificName: responseText.match(/\*\*Scientific Name:\*\*\s*([\s\S]*?)(?=\*\*Description:\*\*|$)/i),
                description: responseText.match(/\*\*Description:\*\*\s*([\s\S]*?)(?=\*\*Control Measures:\*\*|$)/i),
                controlMeasures: responseText.match(/\*\*Control Measures:\*\*\s*([\s\S]*)/i)
            };

            if (sections.commonName && sections.description && sections.controlMeasures) {
                 setResult({
                    commonName: sections.commonName[1].trim(),
                    scientificName: sections.scientificName ? sections.scientificName[1].trim() : "N/A",
                    description: sections.description[1].trim(),
                    controlMeasures: sections.controlMeasures[1].trim(),
                });
            } else {
                 setResult({
                    commonName: "",
                    scientificName: "",
                    description: "",
                    controlMeasures: "",
                    isUnstructured: true,
                    rawText: responseText
                });
            }

        } catch (e) {
            console.error("Analysis failed:", e);
            let userMessage = 'An unexpected error occurred while analyzing the image. Please try again.';
            if (e instanceof Error) {
                const lowerCaseMessage = e.message.toLowerCase();
                if (lowerCaseMessage.includes('failed to fetch') || lowerCaseMessage.includes('network request failed')) {
                    userMessage = 'Network error. Please check your internet connection and try again.';
                } else if (lowerCaseMessage.includes('api key not valid')) {
                    userMessage = 'The AI service API key is invalid. Please contact support.';
                } else if (lowerCaseMessage.includes('billing')) {
                    userMessage = 'There is an issue with the AI service billing configuration. Please contact support.';
                }
            }
            setError(userMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const formatAiResponse = (text: string) => {
        let formattedText = text.replace(/\*\*(.*?)\*\*|\*(.*?)\*/g, '<strong>$1$2</strong>');
        formattedText = formattedText.replace(/^\s*[\*-]\s*(.*)/gm, '<li class="ml-4">$1</li>');
        formattedText = formattedText.replace(/(<li>.*<\/li>)/gs, '<ul class="list-disc list-inside">$1</ul>');
        formattedText = formattedText.split('\n').filter(line => line.trim()).map(line => {
             if (line.startsWith('<ul>') || line.startsWith('<li>')) return line;
             return `<p class="mb-2">${line}</p>`;
        }).join('');
        return { __html: formattedText };
    };

    if (!isOnline) {
        return <OfflineNotification message="Pest identification requires an internet connection to analyze images." />;
    }

    if (isCameraOpen) {
        return (
            <div className="w-full flex flex-col items-center space-y-4">
                <div className="relative w-full">
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full rounded-xl shadow-md bg-slate-900"
                        aria-label="Live camera feed"
                    ></video>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-3/4 max-w-xs h-3/4 border-2 border-white/50 rounded-lg"></div>
                    </div>
                </div>
                <div className="w-full flex space-x-4">
                    <button onClick={closeCamera} className="bg-slate-200 text-slate-800 py-3 px-4 rounded-lg font-semibold hover:bg-slate-300 flex-grow">
                        Cancel
                    </button>
                    <button onClick={handleCapture} className="bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 flex-grow flex items-center justify-center gap-2">
                        <Icon name="camera" className="w-5 h-5" />
                        Capture
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center space-y-6">
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                className="hidden"
            />

            {!imagePreview && (
                 <div
                    className="w-full flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-300 rounded-xl text-center"
                >
                    <Icon name="scan-line" className="w-16 h-16 text-slate-400 mb-4" />
                    <h3 className="text-lg font-semibold text-slate-700">Identify Pest or Disease</h3>
                    <p className="text-slate-500 text-sm mt-1 max-w-xs">Use your camera to take a photo or upload an image from your gallery.</p>
                     <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full max-w-sm">
                        <button type="button" onClick={handleTakePhotoClick} className="flex-1 bg-blue-600 text-white py-3 px-5 rounded-lg font-semibold hover:bg-blue-700 flex items-center justify-center gap-2 transition-all">
                            <Icon name="camera" className="w-5 h-5" />
                            Take Photo
                        </button>
                        <button type="button" onClick={handleFileSelect} className="flex-1 bg-green-600 text-white py-3 px-5 rounded-lg font-semibold hover:bg-green-700 flex items-center justify-center gap-2 transition-all">
                            <Icon name="upload" className="w-5 h-5" />
                            Upload Image
                        </button>
                    </div>
                </div>
            )}
            
            {imagePreview && (
                 <div className="w-full text-center">
                    <img src={imagePreview} alt="Selected crop or pest" className={`rounded-xl max-h-72 w-auto mx-auto shadow-md ${isLoading ? 'opacity-50' : ''}`} />
                    {!result && (
                        <div className="mt-4 flex space-x-2 justify-center">
                            <button onClick={resetState} disabled={isLoading} className="bg-slate-200 text-slate-800 py-3 px-4 rounded-lg font-semibold hover:bg-slate-300 disabled:opacity-50 flex-grow">
                                Start Over
                            </button>
                            <button onClick={handleIdentify} disabled={isLoading} className="bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 disabled:bg-green-400 flex-grow flex items-center justify-center">
                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Analyzing...
                                    </>
                                ) : (
                                    'Identify Pest/Disease'
                                )}
                            </button>
                        </div>
                    )}
                </div>
            )}
            
            {error && (
                <div className="w-full bg-red-100 border border-red-200 text-red-800 text-sm p-4 rounded-lg text-center">
                    <p><span className="font-bold">Error:</span> {error}</p>
                </div>
            )}

            {result && (
                <div className="w-full space-y-4">
                    <div className="bg-white p-5 rounded-xl border border-slate-200 text-left">
                        {result.isUnstructured ? (
                            <div className="text-slate-700 leading-relaxed space-y-2" dangerouslySetInnerHTML={formatAiResponse(result.rawText || "")} />
                        ) : (
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Common Name</h4>
                                    <p className="text-xl font-bold text-slate-800">{result.commonName}</p>
                                </div>
                                {result.scientificName && result.scientificName.toLowerCase() !== 'n/a' && (
                                     <div>
                                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Scientific Name</h4>
                                        <p className="text-lg font-medium text-slate-600 italic">{result.scientificName}</p>
                                    </div>
                                )}
                                <div className="border-t border-slate-200"></div>
                                <div>
                                    <h4 className="text-lg font-semibold text-slate-800 mb-1">Description</h4>
                                    <div className="text-slate-700 leading-relaxed space-y-2" dangerouslySetInnerHTML={formatAiResponse(result.description)} />
                                </div>
                                 <div>
                                    <h4 className="text-lg font-semibold text-slate-800 mb-1">Control Measures</h4>
                                    <div className="text-slate-700 leading-relaxed space-y-2" dangerouslySetInnerHTML={formatAiResponse(result.controlMeasures)} />
                                </div>
                            </div>
                        )}
                    </div>
                    <button onClick={resetState} className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700">
                        Start a New Scan
                    </button>
                </div>
            )}
        </div>
    );
};

export default PestIDPage;
