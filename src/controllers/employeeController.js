import { reactive } from "vue";
import Employee from "../models/Employee";

const STORAGE_KEY = "employees-list";

function loadFromStorage() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((e) => new Employee(e));
  } catch {
    return [];
  }
}

const state = reactive({
  employees: loadFromStorage(),
});

function persist() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(state.employees || [])
  );
}

class EmployeeController {
  getAll() {
    return state.employees;
  }

  addEmployee(payload) {
    const employee = new Employee({
      id: Date.now().toString(),
      ...payload,
    });
    state.employees.push(employee);
    persist();
  }

  updateEmployee(id, payload) {
    const idx = state.employees.findIndex((e) => e.id === id);
    if (idx === -1) return;
    state.employees[idx] = new Employee({
      ...state.employees[idx],
      ...payload,
      id,
    });
    persist();
  }
}

export const employeeController = new EmployeeController();

export function useEmployeesState() {
  return state;
}
