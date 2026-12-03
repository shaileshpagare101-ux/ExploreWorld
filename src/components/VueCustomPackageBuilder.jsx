import React, { useEffect, useRef } from 'react';
import { createApp } from 'vue';
import CustomPackageBuilder from './CustomPackageBuilder.vue';

export default function VueCustomPackageBuilder({ onBookCustom }) {
  const mountRef = useRef(null);
  const vueInstanceRef = useRef(null);

  useEffect(() => {
    if (mountRef.current && !vueInstanceRef.current) {
      const app = createApp(CustomPackageBuilder, {
        onBookingRequest: (payload) => {
          if (onBookCustom) {
            onBookCustom(payload);
          }
        }
      });
      app.mount(mountRef.current);
      vueInstanceRef.current = app;
    }

    return () => {
      if (vueInstanceRef.current) {
        vueInstanceRef.current.unmount();
        vueInstanceRef.current = null;
      }
    };
  }, [onBookCustom]);

  return (
    <div className="w-full">
      <div ref={mountRef} />
    </div>
  );
}
