/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedSubscription<InputType, OutputType> = string & {
  __generatedSubscriptionInput: InputType;
  __generatedSubscriptionOutput: OutputType;
};

export const onCreateFlight = /* GraphQL */ `subscription OnCreateFlight(
  $filter: ModelSubscriptionFlightFilterInput
  $owner: String
) {
  onCreateFlight(filter: $filter, owner: $owner) {
    id
    flightNumber
    departure
    destination
    date
    duration
    fuelUsed
    distance
    maintenanceStatus
    notes
    owner
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateFlightSubscriptionVariables,
  APITypes.OnCreateFlightSubscription
>;
export const onUpdateFlight = /* GraphQL */ `subscription OnUpdateFlight(
  $filter: ModelSubscriptionFlightFilterInput
  $owner: String
) {
  onUpdateFlight(filter: $filter, owner: $owner) {
    id
    flightNumber
    departure
    destination
    date
    duration
    fuelUsed
    distance
    maintenanceStatus
    notes
    owner
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateFlightSubscriptionVariables,
  APITypes.OnUpdateFlightSubscription
>;
export const onDeleteFlight = /* GraphQL */ `subscription OnDeleteFlight(
  $filter: ModelSubscriptionFlightFilterInput
  $owner: String
) {
  onDeleteFlight(filter: $filter, owner: $owner) {
    id
    flightNumber
    departure
    destination
    date
    duration
    fuelUsed
    distance
    maintenanceStatus
    notes
    owner
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteFlightSubscriptionVariables,
  APITypes.OnDeleteFlightSubscription
>;
export const onCreateMetric = /* GraphQL */ `subscription OnCreateMetric(
  $filter: ModelSubscriptionMetricFilterInput
  $owner: String
) {
  onCreateMetric(filter: $filter, owner: $owner) {
    id
    month
    totalFlights
    totalHours
    totalFuel
    averageEfficiency
    owner
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateMetricSubscriptionVariables,
  APITypes.OnCreateMetricSubscription
>;
export const onUpdateMetric = /* GraphQL */ `subscription OnUpdateMetric(
  $filter: ModelSubscriptionMetricFilterInput
  $owner: String
) {
  onUpdateMetric(filter: $filter, owner: $owner) {
    id
    month
    totalFlights
    totalHours
    totalFuel
    averageEfficiency
    owner
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateMetricSubscriptionVariables,
  APITypes.OnUpdateMetricSubscription
>;
export const onDeleteMetric = /* GraphQL */ `subscription OnDeleteMetric(
  $filter: ModelSubscriptionMetricFilterInput
  $owner: String
) {
  onDeleteMetric(filter: $filter, owner: $owner) {
    id
    month
    totalFlights
    totalHours
    totalFuel
    averageEfficiency
    owner
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteMetricSubscriptionVariables,
  APITypes.OnDeleteMetricSubscription
>;
