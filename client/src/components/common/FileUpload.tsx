import { useCallback, useState } from 'react';
import { Box, Typography, IconButton, Paper } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import CloseIcon from '@mui/icons-material/Close';

interface FileUploadProps {
  accept: string;
  onChange: (file: File | null) => void;
  error?: string;
  disabled?: boolean;
}

export function FileUpload({ accept, onChange, error, disabled }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileChange = useCallback(
    (selectedFile: File | null) => {
      setFile(selectedFile);
      onChange(selectedFile);
    },
    [onChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);

      if (disabled) return;

      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile) {
        handleFileChange(droppedFile);
      }
    },
    [disabled, handleFileChange]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0] || null;
      handleFileChange(selectedFile);
    },
    [handleFileChange]
  );

  const clearFile = useCallback(() => {
    handleFileChange(null);
  }, [handleFileChange]);

  return (
    <Box>
      {file ? (
        <Paper
          variant="outlined"
          sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderColor: error ? 'error.main' : 'divider',
          }}
        >
          <Box display="flex" alignItems="center" gap={1}>
            <InsertDriveFileIcon color="primary" />
            <Box>
              <Typography variant="body2">{file.name}</Typography>
              <Typography variant="caption" color="text.secondary">
                {(file.size / 1024).toFixed(1)} KB
              </Typography>
            </Box>
          </Box>
          <IconButton size="small" onClick={clearFile} disabled={disabled}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Paper>
      ) : (
        <Box
          component="label"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          sx={{
            display: 'block',
            p: 4,
            textAlign: 'center',
            cursor: disabled ? 'default' : 'pointer',
            bgcolor: isDragOver ? 'action.hover' : 'background.paper',
            border: 1,
            borderColor: error ? 'error.main' : isDragOver ? 'primary.main' : 'divider',
            borderStyle: 'dashed',
            borderRadius: 1,
            transition: 'all 0.2s',
            opacity: disabled ? 0.5 : 1,
          }}
        >
          <input
            type="file"
            accept={accept}
            onChange={handleInputChange}
            hidden
            disabled={disabled}
          />
          <CloudUploadIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
          <Typography variant="body1" gutterBottom>
            Drag and drop your CV here
          </Typography>
          <Typography variant="body2" color="text.secondary">
            or click to browse (.txt files only)
          </Typography>
        </Box>
      )}
      {error && (
        <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
          {error}
        </Typography>
      )}
    </Box>
  );
}
