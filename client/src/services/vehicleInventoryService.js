
import { vehicles } from "../data/vehicles";

const STORAGE_KEY = "driveease_vehicle_inventory";

const defaultStatuses = [
  "Available",
  "Reserved",
  "Rented",
  "Maintenance",
];

// CHECK VEHICLE STATUS USING ITS COLOURS
const getUpdatedAvailability = (vehicle) => {
  const currentStatus = vehicle.availability || "Available";

  // Do not override these manually assigned statuses
  if (
    currentStatus === "Rented" ||
    currentStatus === "Maintenance"
  ) {
    return currentStatus;
  }

  const colors = vehicle.colors || [];
  const unavailableColors = vehicle.unavailableColors || [];

  if (colors.length === 0) {
    return currentStatus;
  }

  const allColorsReserved = colors.every((color) =>
    unavailableColors.includes(color.name)
  );

  return allColorsReserved ? "Reserved" : "Available";
};

// GET ALL VEHICLES
export const getVehicles = () => {
  try {
    const savedVehicles = localStorage.getItem(STORAGE_KEY);

    if (savedVehicles) {
      return JSON.parse(savedVehicles).map((vehicle) => {
        const updatedVehicle = {
          ...vehicle,
          unavailableColors: vehicle.unavailableColors || [],
        };

        updatedVehicle.availability =
          getUpdatedAvailability(updatedVehicle);

        return updatedVehicle;
      });
    }
  } catch (error) {
    console.error("Could not read vehicle inventory:", error);
  }

  const initialVehicles = vehicles.map((vehicle) => {
    const initialVehicle = {
      ...vehicle,
      availability: defaultStatuses.includes(vehicle.availability)
        ? vehicle.availability
        : "Available",
      unavailableColors: [],
    };

    return initialVehicle;
  });

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(initialVehicles)
  );

  return initialVehicles;
};

// SAVE VEHICLES
export const saveVehicles = (vehicleList) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(vehicleList)
  );

  window.dispatchEvent(
    new Event("driveeaseInventoryUpdated")
  );
};

// ADD VEHICLE
export const addVehicle = (vehicle) => {
  const vehicleList = getVehicles();

  const newId =
    vehicleList.length > 0
      ? Math.max(
          ...vehicleList.map((item) => Number(item.id) || 0)
        ) + 1
      : 1;

  const newVehicle = {
    ...vehicle,
    id: newId,
    availability: defaultStatuses.includes(vehicle.availability)
      ? vehicle.availability
      : "Available",
    colors: vehicle.colors || [],
    unavailableColors: vehicle.unavailableColors || [],
  };

  const updatedList = [...vehicleList, newVehicle];

  saveVehicles(updatedList);

  return updatedList;
};

// UPDATE VEHICLE
export const updateVehicle = (id, updatedVehicle) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.map((vehicle) => {
    if (String(vehicle.id) !== String(id)) {
      return vehicle;
    }

    const updated = {
      ...vehicle,
      ...updatedVehicle,
      id: vehicle.id,
      unavailableColors:
        updatedVehicle.unavailableColors ||
        vehicle.unavailableColors ||
        [],
    };

    updated.availability = getUpdatedAvailability(updated);

    return updated;
  });

  saveVehicles(updatedList);

  return updatedList;
};

// DELETE VEHICLE
export const deleteVehicle = (id) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.filter(
    (vehicle) => String(vehicle.id) !== String(id)
  );

  saveVehicles(updatedList);

  return updatedList;
};

// RESERVE A VEHICLE COLOUR AFTER BOOKING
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

    const updatedVehicle = {
      ...vehicle,
      unavailableColors,
    };

    updatedVehicle.availability =
      getUpdatedAvailability(updatedVehicle);

    return updatedVehicle;
  });

  saveVehicles(updatedList);

  return updatedList;
};
