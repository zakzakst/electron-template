import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export const LoginPageSample = () => {
  return (
    <>
      <title>ログイン</title>

      <Card className="w-full max-w-lg mx-auto">
        <CardHeader>
          <CardTitle>ログイン</CardTitle>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">メールアドレス</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="mail@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">パスワード</Label>
                <Input id="password" type="password" required />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="grid grid-cols-2 gap-2">
          <Button type="submit" className="w-full">
            ログイン
          </Button>
          <Button variant="outline" className="w-full">
            ログインせず利用
          </Button>
        </CardFooter>
      </Card>
    </>
  );
};
