# Web Development Project 4 - *Pokémon Discovery Lab*

Submitted by: **Janavi Bhalala**

This web app: **Pokémon Discovery Lab is a random discovery app built with React and the PokéAPI. Users can click a Discover button to fetch a random Pokémon, view its image and attributes, and customize future results by adding attributes to a ban list.**

Time spent: **3** hours spent in total

## Required Features

The following **required** functionality is completed:

* [x] **Application features a 'Discover' or similarly named button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data**

  * [x] Application features a button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data
  * [x] The type of attribute displayed for each image is consistent across API calls

* [x] **Only one item/API call is viewable at a time and at least one image is displayed per API call**

  * [x] A single result of an API call is displayed at a time
  * [x] Displayed attributes match the displayed image
  * [x] There is at least one image per API call

* [x] **API call response results should appear random to the user**

  * [x] Clicking the Discover button displays a random Pokémon result from the API

* [x] **Clicking on a displayed value for one attribute adds it to a displayed ban list**

  * [x] At least one attribute for each API result is clickable
  * [x] Clicking on a clickable attribute not on the ban list immediately adds it to the ban list
  * [x] Clicking on an attribute in the ban list immediately removes it from the ban list

* [x] **Attributes on the ban list prevent further images/API results with that attribute from being displayed**

  * [x] The app checks the ban list before displaying a new Pokémon result
  * [x] Results with banned attributes are skipped when fetching new Pokémon

## Stretch Features

The following **optional** features are implemented:

* [x] Multiple types of attributes are clickable and can be added to the ban list

  * [x] Users can click Type, Ability, Height, and Weight attributes

* [ ] Users can see a stored history of their previously viewed items from this session

  * [ ] A dedicated section of the application displays all the previous images/attributes seen before
  * [ ] Each time the API call button is clicked, the history updates with the newest API result

## Additional Features

The following **additional** features are implemented:

* [x] The app uses a custom Pokémon discovery theme
* [x] The app includes a sidebar for the ban list
* [x] The app displays a loading message while fetching a new Pokémon
* [x] The app displays an error message if the API request fails
* [x] The app uses styled attribute buttons for a more interactive user experience

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='walkthrough.gif' title='Video Walkthrough' width='600' alt='Video Walkthrough' />

GIF created with **ezgif**.

## Notes

One challenge I encountered was choosing an API that worked reliably without needing an API key. I originally tested a dog API, but switched to the PokéAPI because it returned consistent image and attribute data.

Another challenge was making sure banned attributes prevented future results from appearing. I solved this by checking each fetched Pokémon’s attributes against the ban list before displaying it.

## License

```
Copyright 2026 Janavi Bhalala

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
```
