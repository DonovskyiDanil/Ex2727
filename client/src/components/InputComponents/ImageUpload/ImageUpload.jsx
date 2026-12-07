import React, { useRef, useEffect, useId, useState } from 'react';
import classNames from 'classnames';
import { useField } from 'formik';
import styles from './ImageUpload.module.sass';

const ImageUpload = props => {
  const [field, meta, helpers] = useField(props.name);
  const { uploadContainer, inputContainer, imgStyle } = props.classes;
  const fileInputRef = useRef(null);
  const inputId = useId();
  const [preview, setPreview] = useState(null);
  const [previewError, setPreviewError] = useState('');

  const rejectSelectedFile = message => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    helpers.setValue(null);
    setPreview(null);
    setPreviewError(message);
  };

  const onChange = e => {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    const supportedTypes = new Set([
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
    ]);
    if (!supportedTypes.has(file.type)) {
      e.target.value = '';
      helpers.setValue(null);
      setPreview(null);
      setPreviewError('Choose a PNG, JPEG, GIF, or WEBP image.');
      return;
    }

    setPreviewError('');
    helpers.setValue(file);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreview(reader.result);
      } else {
        rejectSelectedFile('The selected image could not be previewed.');
      }
    };
    reader.onerror = () => {
      rejectSelectedFile('The selected image could not be read. Choose another file.');
    };
    reader.readAsDataURL(file);
  };

  const handleClear = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    helpers.setValue(null);
    setPreview(null);
    setPreviewError('');
  };
  useEffect(() => {
    if (!field.value) {
      setPreview(null);
    }
  }, [field.value]);

  return (
    <div className={uploadContainer}>
      <div className={inputContainer}>
        <span>Supported images: PNG, JPEG, GIF, WEBP (up to 5 MB)</span>
        <input
          ref={fileInputRef}
          id={inputId}
          name={field.name}
          type="file"
          accept="image/png,image/jpeg,image/gif,image/webp"
          onChange={onChange}
        />
        <label htmlFor={inputId}>Choose file</label>
        {field.value && (
          <button type="button" onClick={handleClear} className={styles.clearButton}>
            Clear
          </button>
        )}
      </div>

      {preview && (
        <img
          id="imagePreview"
          src={preview}
          className={classNames(imgStyle)}
          alt="Selected image preview"
          onError={() => {
            rejectSelectedFile('The selected file is not a valid image. Choose another file.');
          }}
        />
      )}
      {previewError && (
        <div className={styles.error} role="alert">
          {previewError}
        </div>
      )}
      {meta.touched && meta.error && (
        <div className={styles.error}>{meta.error}</div>
      )}
    </div>
  );
};

export default ImageUpload;
