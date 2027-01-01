set shell := ["bash", "-euo", "pipefail", "-c"]

default:
  @just --list

install:
  bun install
