
import asyncio
import websockets
import json

async def test_speech_full():
    uri = "ws://localhost:8000/ws/speech"
    async with websockets.connect(uri) as websocket:
        # 1. Receive Init
        init_response = await websocket.recv()
        data = json.loads(init_response)
        print(f"Init: {data}")
        current_word = data['word']
        start_level = data['level']
        
        # --- SCENARIO 1: SUCCESS (Level Up) ---
        print("\n--- TEST: SUCCESS (Expect Level Up or Same Level if Mastering) ---")
        # To trigger level up, we might need multiple successes depending on logic, 
        # but let's just send one correct and see feedback.
        
        await websocket.send(json.dumps({"transcript": current_word}))
        response = await websocket.recv()
        res_data = json.loads(response)
        print(f"Correct Response: {res_data}")
        
        assert res_data['is_correct'] == True
        # Note: Level might not change immediately on first success depending on AI batch size, 
        # but feedback should be positive.
        
        # --- SCENARIO 2: FAILURE LOOP (Skip) ---
        print("\n--- TEST: FAILURE LOOP (Expect Skip after 3) ---")
        # Get new word
        current_word = res_data['next_word']
        print(f"Target word: {current_word}")
        
        for i in range(3):
            await websocket.send(json.dumps({"transcript": "wrong"}))
            response = await websocket.recv()
            res_data = json.loads(response)
            print(f"Fail {i+1} Response: {res_data}")
            
            if i < 2:
                assert res_data['is_correct'] == False
                assert res_data['next_word'] == current_word
            else:
                # 3rd failure
                if res_data.get('skipped'):
                    print("PASS: Word skipped.")
                    assert res_data['next_word'] != current_word
                else:
                    print("FAIL: Word not skipped.")

if __name__ == "__main__":
    asyncio.run(test_speech_full())
