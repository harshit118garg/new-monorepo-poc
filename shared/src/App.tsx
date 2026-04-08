import { Button } from "./ui";
import type { ButtonProps } from "./ui";

import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui";
import type { CardProps } from "./ui";

import { useStorage } from "./hooks/use-storage";

import httpClient from "./httpClient";
import InputField from "./ui/input";
import useDTO from "./hooks/use-dto";

export function UI() {
  return {
    Button: Button,
    Card: {
      Root: Card,
      Action: CardAction,
      Content: CardContent,
      Description: CardDescription,
      Footer: CardFooter,
      Header: CardHeader,
      Title: CardTitle,
    },
    InputField: InputField
  };
}

export function HOOKS() {
  return {
    useStorage: useStorage,
    useDTO: useDTO,
  };
}

export function HTTP() {
  return {
    apiClient: httpClient,
  };
}

export type { ButtonProps, CardProps };
export type { DTO, DefaultRulesTypes, MenuTextColorTypes } from "./types";
