import { Upload, X, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useImagePicker } from './useImagePicker';

interface ImagePickerProps {
    onImagesChange?: (files: File[], oldImages: any[]) => void;
    maxFileSize?: number;
    oldImages?: string | string[] | any;
    label?: string;
    multiple?: boolean;
    disabled?: boolean;
    error?: string;
    maxImages?: number;
}

export function ImagePicker({
    onImagesChange,
    oldImages,
    maxFileSize = 2 * 1024 * 1024,
    multiple = true,
    disabled = false,
    label = 'Upload Images',
    error,
    maxImages,
}: ImagePickerProps) {
    const { t } = useTranslation();
    const {
        images,
        imagePreviews,
        currentOldImages,
        normalizedOldImages,
        isDragging,
        totalImageCount,
        showUploadZone,
        handleDragOver,
        handleDragLeave,
        handleDrop,
        handleFileInput,
        removeImage,
        removeOldImage,
        getImageUrl,
        getImageName,
    } = useImagePicker({
        onImagesChange,
        maxFileSize,
        oldImages,
        multiple,
        maxImages,
    });

    const acceptedImageTypes = 'image/jpeg,image/jpg,image/png,image/gif,image/webp';
    const displayLabel = label || t('imagePicker.uploadImages');

    return (
        <div className="w-full space-y-4 max-w-full">
            <div className="flex items-center justify-between">
                <span className='text-[#0E4E5D] font-medium text-base flex flex-row items-center dark:text-shadow_blue'>
                    {displayLabel}
                    {!multiple && <span className="ml-2 text-xs text-gray-500 dark:text-gray-400"> {t('imagePicker.singleImageNote')}</span>}
                    {multiple && maxImages && (
                        <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                            {t('imagePicker.imageCount', { current: totalImageCount, max: maxImages })}
                        </span>
                    )}
                </span>
            </div>

            {/* Upload Zone */}
            {showUploadZone && (
                <div
                    onDragOver={!disabled ? handleDragOver : undefined}
                    onDragLeave={!disabled ? handleDragLeave : undefined}
                    onDrop={!disabled ? handleDrop : undefined}
                    className={`
                        border-2 border-dashed rounded-lg p-8
                        flex flex-col items-center justify-center
                        transition-colors duration-200
                        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                        ${isDragging
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : error
                                ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                                : 'border-gray-300 hover:border-gray-400 dark:border-gray-600'
                        }
                    `}
                >
                    <ImageIcon className="w-12 h-12 text-gray-400 mb-4" />
                    <p className="text-gray-600 dark:text-gray-300 text-center mb-1">
                        {!multiple
                            ? t('imagePicker.dragDropSingle')
                            : t('imagePicker.dragDropMultiple')
                        }
                    </p>
                    <label className={`${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
                        <span className="text-main px-4 py-2 rounded-lg transition-colors hover:underline">
                            {!multiple
                                ? t('imagePicker.browseSingle')
                                : t('imagePicker.browseMultiple')
                            }
                        </span>
                        <input
                            type="file"
                            disabled={disabled}
                            className="hidden"
                            onChange={handleFileInput}
                            multiple={multiple}
                            accept={acceptedImageTypes}
                        />
                    </label>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                        {t('imagePicker.supportedFormats')}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        {t('imagePicker.maxSize', { size: Math.round(maxFileSize / 1024 / 1024) })}
                    </p>
                </div>
            )}

            {error && (
                <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 p-4 rounded-lg flex items-center">
                    <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0 me-1" />
                    <p className="text-sm">{error}</p>
                </div>
            )}

            {/* Display old images and new images together */}
            {(multiple ? (currentOldImages.length > 0 || images.length > 0) : (images.length > 0 || normalizedOldImages.length > 0)) && (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
                    <h3 className="text-lg text-[#0E4E5D] dark:text-gray-200 font-semibold mb-3">
                        {!multiple
                            ? (images.length > 0 ? t('imagePicker.selectedImageSingle') : t('imagePicker.currentImageSingle'))
                            : t('imagePicker.selectedImageMultiple', {
                                count: totalImageCount,
                                max: maxImages ? `/${maxImages}` : ''
                            })
                        }
                    </h3>
                    <div className={`${!multiple
                        ? 'flex justify-center'
                        : 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'
                        }`}>

                        {/* Render old images first (only in multi mode, or single mode when no new images) */}
                        {multiple && currentOldImages.map((image: any, index: number) => {
                            const imageUrl = getImageUrl(image);
                            return (
                                <div
                                    key={`old-${index}`}
                                    className="relative group rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 aspect-square"
                                >
                                    <Link to={imageUrl} target="_blank" className="block w-full h-full">
                                        <img
                                            src={imageUrl}
                                            alt={`Old Image ${index + 1}`}
                                            className="w-full h-full object-cover transition-transform group-hover:scale-110"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = '/placeholder-image.png';
                                            }}
                                        />
                                    </Link>
                                    {!disabled && (
                                        <button
                                            title="Remove image"
                                            type="button"
                                            onClick={() => removeOldImage(index)}
                                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5
                                                    opacity-0 group-hover:opacity-100 transition-opacity
                                                    hover:bg-red-600 shadow-lg z-10"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    )}
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2
                                        opacity-0 group-hover:opacity-100 transition-opacity">
                                        <p className="text-white text-xs truncate">
                                            {getImageName(image)}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Single mode: show old image only when no new images */}
                        {!multiple && images.length === 0 && normalizedOldImages.map((image: any, index: number) => {
                            const imageUrl = getImageUrl(image);
                            return (
                                <div
                                    key={`old-single-${index}`}
                                    className="relative group rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 w-48 h-48"
                                >
                                    <Link to={imageUrl} target="_blank" className="block w-full h-full">
                                        <img
                                            src={imageUrl}
                                            alt={`Image ${index + 1}`}
                                            className="w-full h-full object-cover transition-transform group-hover:scale-110"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = '/placeholder-image.png';
                                            }}
                                        />
                                    </Link>
                                    {!disabled && (
                                        <button
                                            title="Remove image"
                                            type="button"
                                            onClick={() => removeOldImage(index)}
                                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5
                            opacity-0 group-hover:opacity-100 transition-opacity
                            hover:bg-red-600 shadow-lg z-10"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    )}
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2
                          opacity-0 group-hover:opacity-100 transition-opacity">
                                        <p className="text-white text-xs truncate">
                                            {getImageName(image)}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Render new images */}
                        {images.map((file, index) => {
                            const previewUrl = imagePreviews[index];
                            if (!previewUrl) return null;

                            return (
                                <div
                                    key={`new-${index}`}
                                    className={`relative group rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 ${!multiple ? 'w-48 h-48' : 'aspect-square'
                                        }`}
                                >
                                    <img
                                        src={previewUrl}
                                        alt={file.name}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            console.error('Error loading preview for:', file.name);
                                            (e.target as HTMLImageElement).src = '/placeholder-image.png';
                                        }}
                                    />

                                    {!disabled && (
                                        <button
                                            title="Remove image"
                                            type="button"
                                            onClick={() => removeImage(index)}
                                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5
                                                     opacity-0 group-hover:opacity-100 transition-opacity
                                                     hover:bg-red-600 shadow-lg z-10"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent
                                                  opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="absolute bottom-0 left-0 right-0 p-3">
                                            <p className="text-white text-xs font-medium truncate mb-1">
                                                {file.name}
                                            </p>
                                            <p className="text-white/80 text-xs">
                                                {(file.size / 1024).toFixed(1)} {t('imagePicker.kilobytes')}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Add More Button (for multiple mode when at capacity) */}
            {multiple && !showUploadZone && totalImageCount > 0 && (
                <div className="text-center">
                    <label className={`inline-flex items-center gap-2 px-4 py-2 bg-main text-white rounded-lg 
                                      transition-colors ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-main/90'}`}>
                        <Upload className="w-4 h-4" />
                        <span>{t('imagePicker.addMoreImages')}</span>
                        <input
                            type="file"
                            disabled={disabled}
                            className="hidden"
                            onChange={handleFileInput}
                            multiple={multiple}
                            accept={acceptedImageTypes}
                        />
                    </label>
                </div>
            )}
        </div>
    );
}