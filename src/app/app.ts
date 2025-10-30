import {
  Component,
  ComponentRef,
  OnDestroy,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MicroFrontend } from './micro-frontend';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnDestroy {
  protected title = 'e-commerce';
  @ViewChild('productList', { read: ViewContainerRef, static: true })
  listContainer!: ViewContainerRef;

  private listComponentRef: ComponentRef<any> | null = null;
  productId: any;

  constructor(private microfrontendService: MicroFrontend) {}

  async ngOnInit() {
    try {
      const listModule = await this.microfrontendService.loadRemoteComponent(
        4201,
        'product-list'
      );
      console.log('listModule: ', listModule);

      this.listContainer.clear();
      console.log('this.listContainer: ', this.listContainer);
      this.listComponentRef = this.listContainer.createComponent(
        listModule.App
      );
      this.listComponentRef.changeDetectorRef.detectChanges();
    } catch (err) {
      console.error('Failed to load remote component', err);
    }

    window.addEventListener('productSelected', (event: Event) => {
      const customEvent = event as CustomEvent;
      this.productId = customEvent?.detail?.productId;
      console.log('this.productId: ', this.productId);
    });
  }

  ngOnDestroy(): void {
    if (this.listComponentRef) {
      this.listComponentRef.destroy();
    }
    window.removeEventListener('movieSelected', (event: Event) => {});
  }
}
