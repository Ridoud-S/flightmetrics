/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedQuery<InputType, OutputType> = string & {
  __generatedQueryInput: InputType;
  __generatedQueryOutput: OutputType;
};

export const getFlight = /* GraphQL */ `query GetFlight($id: ID!) {
  getFlight(id: $id) {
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
` as GeneratedQuery<APITypes.GetFlightQueryVariables, APITypes.GetFlightQuery>;
export const listFlights = /* GraphQL */ `query ListFlights(
  $filter: ModelFlightFilterInput
  $limit: Int
  $nextToken: String
) {
  listFlights(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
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
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListFlightsQueryVariables,
  APITypes.ListFlightsQuery
>;
export const getMetric = /* GraphQL */ `query GetMetric($id: ID!) {
  getMetric(id: $id) {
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
` as GeneratedQuery<APITypes.GetMetricQueryVariables, APITypes.GetMetricQuery>;
export const listMetrics = /* GraphQL */ `query ListMetrics(
  $filter: ModelMetricFilterInput
  $limit: Int
  $nextToken: String
) {
  listMetrics(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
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
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListMetricsQueryVariables,
  APITypes.ListMetricsQuery
>;
