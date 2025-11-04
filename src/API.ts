/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.

export type CreateFlightInput = {
  id?: string | null,
  flightNumber: string,
  departure: string,
  destination: string,
  date: string,
  duration: number,
  fuelUsed: number,
  distance: number,
  maintenanceStatus: string,
  notes?: string | null,
  owner?: string | null,
};

export type ModelFlightConditionInput = {
  flightNumber?: ModelStringInput | null,
  departure?: ModelStringInput | null,
  destination?: ModelStringInput | null,
  date?: ModelStringInput | null,
  duration?: ModelFloatInput | null,
  fuelUsed?: ModelFloatInput | null,
  distance?: ModelFloatInput | null,
  maintenanceStatus?: ModelStringInput | null,
  notes?: ModelStringInput | null,
  owner?: ModelStringInput | null,
  and?: Array< ModelFlightConditionInput | null > | null,
  or?: Array< ModelFlightConditionInput | null > | null,
  not?: ModelFlightConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelStringInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  size?: ModelSizeInput | null,
};

export enum ModelAttributeTypes {
  binary = "binary",
  binarySet = "binarySet",
  bool = "bool",
  list = "list",
  map = "map",
  number = "number",
  numberSet = "numberSet",
  string = "string",
  stringSet = "stringSet",
  _null = "_null",
}


export type ModelSizeInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
};

export type ModelFloatInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
};

export type Flight = {
  __typename: "Flight",
  id: string,
  flightNumber: string,
  departure: string,
  destination: string,
  date: string,
  duration: number,
  fuelUsed: number,
  distance: number,
  maintenanceStatus: string,
  notes?: string | null,
  owner?: string | null,
  createdAt: string,
  updatedAt: string,
};

export type UpdateFlightInput = {
  id: string,
  flightNumber?: string | null,
  departure?: string | null,
  destination?: string | null,
  date?: string | null,
  duration?: number | null,
  fuelUsed?: number | null,
  distance?: number | null,
  maintenanceStatus?: string | null,
  notes?: string | null,
  owner?: string | null,
};

export type DeleteFlightInput = {
  id: string,
};

export type CreateMetricInput = {
  id?: string | null,
  month: string,
  totalFlights: number,
  totalHours: number,
  totalFuel: number,
  averageEfficiency: number,
  owner?: string | null,
};

export type ModelMetricConditionInput = {
  month?: ModelStringInput | null,
  totalFlights?: ModelIntInput | null,
  totalHours?: ModelFloatInput | null,
  totalFuel?: ModelFloatInput | null,
  averageEfficiency?: ModelFloatInput | null,
  owner?: ModelStringInput | null,
  and?: Array< ModelMetricConditionInput | null > | null,
  or?: Array< ModelMetricConditionInput | null > | null,
  not?: ModelMetricConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelIntInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
};

export type Metric = {
  __typename: "Metric",
  id: string,
  month: string,
  totalFlights: number,
  totalHours: number,
  totalFuel: number,
  averageEfficiency: number,
  owner?: string | null,
  createdAt: string,
  updatedAt: string,
};

export type UpdateMetricInput = {
  id: string,
  month?: string | null,
  totalFlights?: number | null,
  totalHours?: number | null,
  totalFuel?: number | null,
  averageEfficiency?: number | null,
  owner?: string | null,
};

export type DeleteMetricInput = {
  id: string,
};

export type ModelFlightFilterInput = {
  id?: ModelIDInput | null,
  flightNumber?: ModelStringInput | null,
  departure?: ModelStringInput | null,
  destination?: ModelStringInput | null,
  date?: ModelStringInput | null,
  duration?: ModelFloatInput | null,
  fuelUsed?: ModelFloatInput | null,
  distance?: ModelFloatInput | null,
  maintenanceStatus?: ModelStringInput | null,
  notes?: ModelStringInput | null,
  owner?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelFlightFilterInput | null > | null,
  or?: Array< ModelFlightFilterInput | null > | null,
  not?: ModelFlightFilterInput | null,
};

export type ModelIDInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  size?: ModelSizeInput | null,
};

export type ModelFlightConnection = {
  __typename: "ModelFlightConnection",
  items:  Array<Flight | null >,
  nextToken?: string | null,
};

export type ModelMetricFilterInput = {
  id?: ModelIDInput | null,
  month?: ModelStringInput | null,
  totalFlights?: ModelIntInput | null,
  totalHours?: ModelFloatInput | null,
  totalFuel?: ModelFloatInput | null,
  averageEfficiency?: ModelFloatInput | null,
  owner?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelMetricFilterInput | null > | null,
  or?: Array< ModelMetricFilterInput | null > | null,
  not?: ModelMetricFilterInput | null,
};

export type ModelMetricConnection = {
  __typename: "ModelMetricConnection",
  items:  Array<Metric | null >,
  nextToken?: string | null,
};

export type ModelSubscriptionFlightFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  flightNumber?: ModelSubscriptionStringInput | null,
  departure?: ModelSubscriptionStringInput | null,
  destination?: ModelSubscriptionStringInput | null,
  date?: ModelSubscriptionStringInput | null,
  duration?: ModelSubscriptionFloatInput | null,
  fuelUsed?: ModelSubscriptionFloatInput | null,
  distance?: ModelSubscriptionFloatInput | null,
  maintenanceStatus?: ModelSubscriptionStringInput | null,
  notes?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionFlightFilterInput | null > | null,
  or?: Array< ModelSubscriptionFlightFilterInput | null > | null,
  owner?: ModelStringInput | null,
};

export type ModelSubscriptionIDInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  in?: Array< string | null > | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionStringInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  in?: Array< string | null > | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionFloatInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  in?: Array< number | null > | null,
  notIn?: Array< number | null > | null,
};

export type ModelSubscriptionMetricFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  month?: ModelSubscriptionStringInput | null,
  totalFlights?: ModelSubscriptionIntInput | null,
  totalHours?: ModelSubscriptionFloatInput | null,
  totalFuel?: ModelSubscriptionFloatInput | null,
  averageEfficiency?: ModelSubscriptionFloatInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionMetricFilterInput | null > | null,
  or?: Array< ModelSubscriptionMetricFilterInput | null > | null,
  owner?: ModelStringInput | null,
};

export type ModelSubscriptionIntInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  in?: Array< number | null > | null,
  notIn?: Array< number | null > | null,
};

export type CreateFlightMutationVariables = {
  input: CreateFlightInput,
  condition?: ModelFlightConditionInput | null,
};

export type CreateFlightMutation = {
  createFlight?:  {
    __typename: "Flight",
    id: string,
    flightNumber: string,
    departure: string,
    destination: string,
    date: string,
    duration: number,
    fuelUsed: number,
    distance: number,
    maintenanceStatus: string,
    notes?: string | null,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateFlightMutationVariables = {
  input: UpdateFlightInput,
  condition?: ModelFlightConditionInput | null,
};

export type UpdateFlightMutation = {
  updateFlight?:  {
    __typename: "Flight",
    id: string,
    flightNumber: string,
    departure: string,
    destination: string,
    date: string,
    duration: number,
    fuelUsed: number,
    distance: number,
    maintenanceStatus: string,
    notes?: string | null,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteFlightMutationVariables = {
  input: DeleteFlightInput,
  condition?: ModelFlightConditionInput | null,
};

export type DeleteFlightMutation = {
  deleteFlight?:  {
    __typename: "Flight",
    id: string,
    flightNumber: string,
    departure: string,
    destination: string,
    date: string,
    duration: number,
    fuelUsed: number,
    distance: number,
    maintenanceStatus: string,
    notes?: string | null,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateMetricMutationVariables = {
  input: CreateMetricInput,
  condition?: ModelMetricConditionInput | null,
};

export type CreateMetricMutation = {
  createMetric?:  {
    __typename: "Metric",
    id: string,
    month: string,
    totalFlights: number,
    totalHours: number,
    totalFuel: number,
    averageEfficiency: number,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateMetricMutationVariables = {
  input: UpdateMetricInput,
  condition?: ModelMetricConditionInput | null,
};

export type UpdateMetricMutation = {
  updateMetric?:  {
    __typename: "Metric",
    id: string,
    month: string,
    totalFlights: number,
    totalHours: number,
    totalFuel: number,
    averageEfficiency: number,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteMetricMutationVariables = {
  input: DeleteMetricInput,
  condition?: ModelMetricConditionInput | null,
};

export type DeleteMetricMutation = {
  deleteMetric?:  {
    __typename: "Metric",
    id: string,
    month: string,
    totalFlights: number,
    totalHours: number,
    totalFuel: number,
    averageEfficiency: number,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type GetFlightQueryVariables = {
  id: string,
};

export type GetFlightQuery = {
  getFlight?:  {
    __typename: "Flight",
    id: string,
    flightNumber: string,
    departure: string,
    destination: string,
    date: string,
    duration: number,
    fuelUsed: number,
    distance: number,
    maintenanceStatus: string,
    notes?: string | null,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListFlightsQueryVariables = {
  filter?: ModelFlightFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListFlightsQuery = {
  listFlights?:  {
    __typename: "ModelFlightConnection",
    items:  Array< {
      __typename: "Flight",
      id: string,
      flightNumber: string,
      departure: string,
      destination: string,
      date: string,
      duration: number,
      fuelUsed: number,
      distance: number,
      maintenanceStatus: string,
      notes?: string | null,
      owner?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetMetricQueryVariables = {
  id: string,
};

export type GetMetricQuery = {
  getMetric?:  {
    __typename: "Metric",
    id: string,
    month: string,
    totalFlights: number,
    totalHours: number,
    totalFuel: number,
    averageEfficiency: number,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListMetricsQueryVariables = {
  filter?: ModelMetricFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListMetricsQuery = {
  listMetrics?:  {
    __typename: "ModelMetricConnection",
    items:  Array< {
      __typename: "Metric",
      id: string,
      month: string,
      totalFlights: number,
      totalHours: number,
      totalFuel: number,
      averageEfficiency: number,
      owner?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type OnCreateFlightSubscriptionVariables = {
  filter?: ModelSubscriptionFlightFilterInput | null,
  owner?: string | null,
};

export type OnCreateFlightSubscription = {
  onCreateFlight?:  {
    __typename: "Flight",
    id: string,
    flightNumber: string,
    departure: string,
    destination: string,
    date: string,
    duration: number,
    fuelUsed: number,
    distance: number,
    maintenanceStatus: string,
    notes?: string | null,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateFlightSubscriptionVariables = {
  filter?: ModelSubscriptionFlightFilterInput | null,
  owner?: string | null,
};

export type OnUpdateFlightSubscription = {
  onUpdateFlight?:  {
    __typename: "Flight",
    id: string,
    flightNumber: string,
    departure: string,
    destination: string,
    date: string,
    duration: number,
    fuelUsed: number,
    distance: number,
    maintenanceStatus: string,
    notes?: string | null,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteFlightSubscriptionVariables = {
  filter?: ModelSubscriptionFlightFilterInput | null,
  owner?: string | null,
};

export type OnDeleteFlightSubscription = {
  onDeleteFlight?:  {
    __typename: "Flight",
    id: string,
    flightNumber: string,
    departure: string,
    destination: string,
    date: string,
    duration: number,
    fuelUsed: number,
    distance: number,
    maintenanceStatus: string,
    notes?: string | null,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateMetricSubscriptionVariables = {
  filter?: ModelSubscriptionMetricFilterInput | null,
  owner?: string | null,
};

export type OnCreateMetricSubscription = {
  onCreateMetric?:  {
    __typename: "Metric",
    id: string,
    month: string,
    totalFlights: number,
    totalHours: number,
    totalFuel: number,
    averageEfficiency: number,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateMetricSubscriptionVariables = {
  filter?: ModelSubscriptionMetricFilterInput | null,
  owner?: string | null,
};

export type OnUpdateMetricSubscription = {
  onUpdateMetric?:  {
    __typename: "Metric",
    id: string,
    month: string,
    totalFlights: number,
    totalHours: number,
    totalFuel: number,
    averageEfficiency: number,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteMetricSubscriptionVariables = {
  filter?: ModelSubscriptionMetricFilterInput | null,
  owner?: string | null,
};

export type OnDeleteMetricSubscription = {
  onDeleteMetric?:  {
    __typename: "Metric",
    id: string,
    month: string,
    totalFlights: number,
    totalHours: number,
    totalFuel: number,
    averageEfficiency: number,
    owner?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};
