import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { Snowflake } from 'lucide-react';

type LoadingImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  containerClassName: string;
};

export function LoadingImage({
  containerClassName,
  className = '',
  onLoad,
  ...props
}: LoadingImageProps) {
  const [loaded, setLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imageRef.current?.complete) {
      setLoaded(true);
    }
  }, [props.src]);

  return (
    <div className={`relative overflow-hidden bg-white ${containerClassName}`}>
      {!loaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center text-ink">
          <div className="flex items-center gap-2">
            <Snowflake className="h-4 w-4 animate-spin" strokeWidth={1.25} />
            <span className="text-[9px] uppercase tracking-[0.18em]">Loading...</span>
          </div>
        </div>
      )}
      <img
        {...props}
        ref={imageRef}
        className={`${className} transition-[opacity,transform] duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={event => {
          setLoaded(true);
          onLoad?.(event);
        }}
      />
    </div>
  );
}
