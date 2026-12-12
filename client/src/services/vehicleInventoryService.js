
import { vehicles } from "../data/vehicles";

const STORAGE_KEY = "driveease_vehicle_inventory";

const defaultStatuses = [
  "Available",
  "Reserved",
  "Rented",
  "Maintenance",
];

export const getVehicles = () => {
  const savedVehicles = localStorage.getItem(STORAGE_KEY);

  if (savedVehicles) {
    return JSON.parse(savedVehicles).map((vehicle) => ({
      ...vehicle,
      unavailableColors: vehicle.unavailableColors || [],
    }));
  }

  const initialVehicles = vehicles.map((vehicle) => ({
    ...vehicle,
    availability: defaultStatuses.includes(vehicle.availability)
      ? vehicle.availability
      : "Available",
    unavailableColors: [],
  }));

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialVehicles));

  return initialVehicles;
};

export const saveVehicles = (vehicleList) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicleList));

  // Notify other pages in this tab that inventory has changed.
  window.dispatchEvent(new Event("driveeaseInventoryUpdated"));
};

export const addVehicle = (vehicle) => {
  const vehicleList = getVehicles();

  const newId =
    vehicleList.length > 0
      ? Math.max(...vehicleList.map((item) => Number(item.id))) + 1
      : 1;

  const newVehicle = {
    ...vehicle,
    id: newId,
    availability: defaultStatuses.includes(vehicle.availability)
      ? vehicle.availability
      : "Available",
    colors: vehicle.colors || [],
  };

  const updatedList = [...vehicleList, newVehicle];

  saveVehicles(updatedList);

  return updatedList;
};

export const updateVehicle = (id, updatedVehicle) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.map((vehicle) =>
    String(vehicle.id) === String(id)
      ? {
          ...vehicle,
          ...updatedVehicle,
          id: vehicle.id,
          availability: defaultStatuses.includes(updatedVehicle.availability)
            ? updatedVehicle.availability
            : vehicle.availability,
        }
      : vehicle
  );

  saveVehicles(updatedList);

  return updatedList;
};

export const deleteVehicle = (id) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.filter(
    (vehicle) => String(vehicle.id) !== String(id)
  );

  saveVehicles(updatedList);

  return updatedList;
};

export const reserveVehicleColor = (id, colorName) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.map((vehicle) => {
    if (String(vehicle.id) !== String(id)) {
      return vehicle;
    }

    const unavailableColors = [
      ...new Set([
        ...(vehicle.unavailableColors || []),
        colorName,
      ]),
    ];

    const allColorsBooked =
      vehicle.colors?.length > 0 &&
      vehicle.colors.every((color) =>
        unavailableColors.includes(color.name)
      );

    return {
      ...vehicle,
      unavailableColors,
      availability: allColorsBooked ? "Reserved" : "Available",
    };
  });

  saveVehicles(updatedList);

  return updatedList;
};