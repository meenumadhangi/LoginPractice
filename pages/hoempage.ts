import { BrowserContext, Locator, Page } from "@playwright/test";
import { BrowserInteractionImp } from "../utilities/BrowserImplementation";


export class HomePage extends BrowserInteractionImp{
   demo:Locator;
   tips:Locator; 
page:Page;
context:BrowserContext;

constructor(page:Page,context:BrowserContext){
    super()
}
