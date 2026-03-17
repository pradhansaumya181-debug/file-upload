import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);

      const fileURL = URL.createObjectURL(selectedFile);
      setPreview(fileURL);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 flex items-center justify-center px-4 py-8">

      {/* Main Card */}
      <div className="w-full max-w-md sm:max-w-lg bg-white/80 backdrop-blur-lg border border-gray-200 shadow-2xl rounded-3xl p-5 sm:p-8 transition-all">

        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800">
            Upload File
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Preview your image or PDF instantly
          </p>
        </div>

        {/* Upload Box */}
        <label className="flex flex-col items-center justify-center w-full h-32 sm:h-36 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">

          <span className="text-gray-500 text-sm">
            Click to upload file
          </span>

          <input
            type="file"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {/* File Info */}
        {file && (
          <div className="mt-4 p-3 bg-gray-50 rounded-xl border flex items-center justify-between">
            <p className="text-sm text-gray-700 truncate">
              {file.name}
            </p>
            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-md">
              {file.type.split("/")[0]}
            </span>
          </div>
        )}

        {/* Preview Section */}
        {preview && (
          <div className="mt-5">
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Preview
            </p>

            <div className="rounded-xl overflow-hidden border shadow-sm">

              {/* Image Preview */}
              {file.type.startsWith("image/") && (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-48 sm:h-60 object-cover"
                />
              )}

              {/* PDF Preview */}
              {file.type === "application/pdf" && (
                <iframe
                  src={preview}
                  title="PDF Preview"
                  className="w-full h-48 sm:h-60"
                />
              )}

              {/* Other Files */}
              {!file.type.startsWith("image/") &&
                file.type !== "application/pdf" && (
                  <div className="p-4 text-center text-red-500 text-sm">
                    Preview not available for this file
                  </div>
                )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
