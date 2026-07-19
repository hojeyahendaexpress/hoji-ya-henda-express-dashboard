'use client';

import {
  Map,
  MapMarker,
  MapRoute,
  MarkerContent,
  MarkerLabel,
} from '@/components/ui/map';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const start = { name: 'Marginal de Luanda', lng: 13.2312, lat: -8.8137 };
const end = { name: 'Taladona', lng: 13.1844, lat: -8.9147 };

interface RouteData {
  coordinates: [number, number][];
  duration: number; // seconds
  distance: number; // meters
}

export function MapView() {
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchRoutes() {
      try {
        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson&alternatives=true`
        );
        const data = await response.json();

        if (data.routes?.length > 0) {
          const routeData: RouteData[] = data.routes.map(
            (route: {
              geometry: { coordinates: [number, number][] };
              duration: number;
              distance: number;
            }) => ({
              coordinates: route.geometry.coordinates,
              duration: route.duration,
              distance: route.distance,
            })
          );
          setRoutes(routeData);
        }
      } catch (error) {
        console.error('Failed to fetch routes:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchRoutes();
  }, []);

  const sortedRoutes = routes
    .map((route, index) => ({ route, index }))
    .sort((a, b) => {
      if (a.index === selectedIndex) return 1;
      if (b.index === selectedIndex) return -1;
      return 0;
    });

  return (
    <div className='h-125 w-full relative'>
      <Map center={[13.234, -8.838]} zoom={11}>
        {sortedRoutes.map(({ route, index }) => {
          const isSelected = index === selectedIndex;
          return (
            <MapRoute
              key={index}
              coordinates={route.coordinates}
              color={isSelected ? '#6366f1' : '#94a3b8'}
              width={isSelected ? 6 : 5}
              opacity={isSelected ? 1 : 0.6}
              onClick={() => setSelectedIndex(index)}
            />
          );
        })}

        <MapMarker longitude={start.lng} latitude={start.lat}>
          <MarkerContent>
            <Image
              height={41}
              width={41}
              src={'/dashboard/marker-user.svg'}
              alt={'marker'}
            ></Image>

            <MarkerLabel position='top'>{start.name}</MarkerLabel>
          </MarkerContent>
        </MapMarker>

        <MapMarker longitude={end.lng} latitude={end.lat}>
          <MarkerContent>
            <div className='size-5 rounded-full bg-primary border-2 border-white shadow-lg' />
            <MarkerLabel position='bottom'>{end.name}</MarkerLabel>
          </MarkerContent>
        </MapMarker>
      </Map>

      {isLoading && (
        <div className='absolute inset-0 flex items-center justify-center bg-background/50'></div>
      )}
    </div>
  );
}
