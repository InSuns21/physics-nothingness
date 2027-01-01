import {dynamoAnimation,dynamoParams} from '../physics/em-266.mjs';
export default {kind:'em-266-dynamo',render:dynamoAnimation,playerModule:'em-266-player.mjs',playerExport:'attachDynamoPlayer',validate(p){dynamoParams(p.animation.params);}};
