import { serviceCategories } from "@/data/servicesData";
import { usStaffingCategories } from "@/data/usStaffingServices";

export const allServiceCategories = [...serviceCategories, ...usStaffingCategories];
