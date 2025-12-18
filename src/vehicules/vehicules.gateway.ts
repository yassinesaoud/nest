import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class VehiculesGateway {
  @WebSocketServer()
  server: Server;

  notifyVehiculeUnavailable(payload: {
    id: string;
    brand?: string;
    model?: string;
  }) {
    this.server.emit('vehicule.unavailable', payload);
  }
}
